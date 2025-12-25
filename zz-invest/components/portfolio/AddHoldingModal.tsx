"use client";

import { useState, useEffect } from "react";
import { useMutation, useAction } from "convex/react";
import { api } from "../../convex/_generated/api";

interface AddHoldingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface SearchResult {
    symbol: string;
    description: string;
    type: string;
}

export function AddHoldingModal({ isOpen, onClose }: AddHoldingModalProps) {
    const [ticker, setTicker] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [shares, setShares] = useState("");
    const [avgCost, setAvgCost] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showResults, setShowResults] = useState(false);

    const addHolding = useMutation(api.holdings.addHolding);
    const searchSymbols = useAction(api.marketData.searchSymbols);

    // Search for symbols as user types
    useEffect(() => {
        const searchStocks = async () => {
            if (ticker.length < 1) {
                setSearchResults([]);
                return;
            }

            setIsSearching(true);
            try {
                const results = await searchSymbols({ query: ticker });
                setSearchResults(results);
                setShowResults(true);
            } catch (error) {
                console.error("Search error:", error);
                setSearchResults([]);
            } finally {
                setIsSearching(false);
            }
        };

        const debounce = setTimeout(searchStocks, 300);
        return () => clearTimeout(debounce);
    }, [ticker]);

    const selectStock = (result: SearchResult) => {
        setTicker(result.symbol);
        setCompanyName(result.description);
        setShowResults(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        // Validation
        if (!ticker.trim()) {
            setError("Ticker symbol is required");
            return;
        }
        if (!companyName.trim()) {
            setError("Company name is required");
            return;
        }
        const sharesNum = parseFloat(shares);
        if (isNaN(sharesNum) || sharesNum <= 0) {
            setError("Shares must be a positive number");
            return;
        }
        const avgCostNum = parseFloat(avgCost);
        if (isNaN(avgCostNum) || avgCostNum <= 0) {
            setError("Average cost must be a positive number");
            return;
        }

        setIsSubmitting(true);
        try {
            await addHolding({
                ticker: ticker.trim(),
                companyName: companyName.trim(),
                shares: sharesNum,
                avgCost: avgCostNum,
            });
            // Reset form and close
            setTicker("");
            setCompanyName("");
            setShares("");
            setAvgCost("");
            setSearchResults([]);
            onClose();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to add holding");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-[#151b2b] rounded-xl border border-gray-800 w-full max-w-md mx-4">
                <div className="p-6 border-b border-gray-800">
                    <h2 className="text-xl font-semibold text-white">Add New Asset</h2>
                    <p className="text-gray-400 text-sm mt-1">
                        Search for a stock and enter your holding details
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    <div className="relative">
                        <label className="block text-gray-400 text-sm mb-2">
                            Search Stock Symbol
                        </label>
                        <input
                            type="text"
                            value={ticker}
                            onChange={(e) => setTicker(e.target.value.toUpperCase())}
                            onFocus={() => setShowResults(true)}
                            placeholder="e.g., AAPL"
                            className="w-full bg-[#0a0e1a] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                            autoComplete="off"
                        />

                        {/* Search Results Dropdown */}
                        {showResults && searchResults.length > 0 && (
                            <div className="absolute z-10 w-full mt-1 bg-[#0a0e1a] border border-gray-700 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                                {searchResults.map((result) => (
                                    <button
                                        key={result.symbol}
                                        type="button"
                                        onClick={() => selectStock(result)}
                                        className="w-full px-4 py-3 text-left hover:bg-gray-800 transition-colors border-b border-gray-800 last:border-b-0"
                                    >
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <div className="text-white font-semibold">{result.symbol}</div>
                                                <div className="text-gray-400 text-sm truncate">{result.description}</div>
                                            </div>
                                            <span className="text-gray-500 text-xs">{result.type}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}

                        {isSearching && (
                            <div className="absolute right-3 top-11 text-gray-500 text-sm">
                                Searching...
                            </div>
                        )}
                    </div>

                    <div>
                        <label className="block text-gray-400 text-sm mb-2">
                            Company Name
                        </label>
                        <input
                            type="text"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            placeholder="e.g., Apple Inc."
                            className="w-full bg-[#0a0e1a] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-400 text-sm mb-2">
                                Number of Shares
                            </label>
                            <input
                                type="number"
                                value={shares}
                                onChange={(e) => setShares(e.target.value)}
                                placeholder="e.g., 50"
                                min="0"
                                step="any"
                                className="w-full bg-[#0a0e1a] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-400 text-sm mb-2">
                                Avg. Cost per Share
                            </label>
                            <input
                                type="number"
                                value={avgCost}
                                onChange={(e) => setAvgCost(e.target.value)}
                                placeholder="e.g., 145.00"
                                min="0"
                                step="0.01"
                                className="w-full bg-[#0a0e1a] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-3 rounded-lg border border-gray-700 text-gray-300 hover:bg-gray-800 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-1 px-4 py-3 rounded-lg bg-cyan-500 text-white font-medium hover:bg-cyan-600 transition-colors disabled:opacity-50"
                        >
                            {isSubmitting ? "Adding..." : "Add Asset"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
