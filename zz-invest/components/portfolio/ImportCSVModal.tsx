"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

interface ImportCSVModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function ImportCSVModal({ isOpen, onClose }: ImportCSVModalProps) {
    const [file, setFile] = useState<File | null>(null);
    const [error, setError] = useState("");
    const [isImporting, setIsImporting] = useState(false);
    const [results, setResults] = useState<any[]>([]);

    const bulkAddHoldings = useMutation(api.holdings.bulkAddHoldings);

    const parseCSV = (text: string) => {
        const lines = text.trim().split("\n");
        if (lines.length < 2) {
            throw new Error("CSV file must have at least a header row and one data row");
        }

        const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
        const holdings = [];

        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(",").map((v) => v.trim());

            // Find column indexes
            const tickerIdx = headers.findIndex((h) => h.includes("ticker") || h.includes("symbol"));
            const companyIdx = headers.findIndex((h) => h.includes("company") || h.includes("name"));
            const sharesIdx = headers.findIndex((h) => h.includes("shares") || h.includes("quantity") || h.includes("qty"));
            const costIdx = headers.findIndex((h) => h.includes("cost") || h.includes("price") || h.includes("avg"));

            if (tickerIdx === -1 || sharesIdx === -1 || costIdx === -1) {
                throw new Error("CSV must have columns for: Ticker/Symbol, Shares/Quantity, and Cost/Price");
            }

            const ticker = values[tickerIdx];
            const companyName = companyIdx !== -1 ? values[companyIdx] : ticker;
            const shares = parseFloat(values[sharesIdx]);
            const avgCost = parseFloat(values[costIdx]);

            if (ticker && !isNaN(shares) && !isNaN(avgCost) && shares > 0 && avgCost > 0) {
                holdings.push({ ticker, companyName, shares, avgCost });
            }
        }

        return holdings;
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            if (!selectedFile.name.endsWith(".csv")) {
                setError("Please select a CSV file");
                return;
            }
            setFile(selectedFile);
            setError("");
        }
    };

    const handleImport = async () => {
        if (!file) {
            setError("Please select a file");
            return;
        }

        setIsImporting(true);
        setError("");

        try {
            const text = await file.text();
            const holdings = parseCSV(text);

            if (holdings.length === 0) {
                throw new Error("No valid holdings found in CSV");
            }

            const importResults = await bulkAddHoldings({ holdings });
            setResults(importResults);

            const successCount = importResults.filter((r) => r.success).length;
            if (successCount === holdings.length) {
                setTimeout(() => {
                    onClose();
                    setFile(null);
                    setResults([]);
                }, 2000);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to import CSV");
        } finally {
            setIsImporting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-[#151b2b] rounded-xl border border-gray-800 w-full max-w-md mx-4">
                <div className="p-6 border-b border-gray-800">
                    <h2 className="text-xl font-semibold text-white">Import from CSV</h2>
                    <p className="text-gray-400 text-sm mt-1">
                        Upload a CSV file with your holdings
                    </p>
                </div>

                <div className="p-6 space-y-4">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    {results.length > 0 && (
                        <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3">
                            <p className="text-cyan-400 text-sm font-medium mb-2">
                                Import Results:
                            </p>
                            <ul className="text-sm space-y-1">
                                {results.map((r, i) => (
                                    <li key={i} className={r.success ? "text-green-400" : "text-red-400"}>
                                        {r.success ? "✓" : "✗"} {r.ticker}
                                        {!r.success && ` - ${r.error}`}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div>
                        <label className="block text-gray-400 text-sm mb-2">
                            CSV File Format
                        </label>
                        <div className="bg-[#0a0e1a] border border-gray-700 rounded-lg p-3 text-xs text-gray-400 mb-4">
                            <p className="mb-2">Your CSV should have columns for:</p>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Ticker or Symbol</li>
                                <li>Company Name (optional)</li>
                                <li>Shares or Quantity</li>
                                <li>Average Cost or Price</li>
                            </ul>
                        </div>

                        <input
                            type="file"
                            accept=".csv"
                            onChange={handleFileChange}
                            className="w-full bg-[#0a0e1a] border border-gray-700 rounded-lg px-4 py-3 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-cyan-500 file:text-white file:cursor-pointer hover:file:bg-cyan-600"
                        />
                    </div>

                    {file && (
                        <div className="text-sm text-gray-400">
                            Selected: {file.name}
                        </div>
                    )}

                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-3 rounded-lg border border-gray-700 text-gray-300 hover:bg-gray-800 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleImport}
                            disabled={!file || isImporting}
                            className="flex-1 px-4 py-3 rounded-lg bg-cyan-500 text-white font-medium hover:bg-cyan-600 transition-colors disabled:opacity-50"
                        >
                            {isImporting ? "Importing..." : "Import"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
