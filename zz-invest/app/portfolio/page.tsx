"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useAction } from "convex/react";
import { api } from "../../convex/_generated/api";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SummaryCards } from "@/components/portfolio/SummaryCards";
import { HoldingsTable } from "@/components/portfolio/HoldingsTable";
import { AddHoldingModal } from "@/components/portfolio/AddHoldingModal";
import { ImportCSVModal } from "@/components/portfolio/ImportCSVModal";
import { Id } from "../../convex/_generated/dataModel";

interface MarketData {
    currentPrice: number;
    dayChangePercent: number;
}

export default function Portfolio() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isImportOpen, setIsImportOpen] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState<Id<"holdings"> | null>(null);
    const [marketData, setMarketData] = useState<Record<string, MarketData | null>>({});
    const [isLoadingPrices, setIsLoadingPrices] = useState(false);

    const holdings = useQuery(api.holdings.getHoldings) ?? [];
    const deleteHolding = useMutation(api.holdings.deleteHolding);
    const fetchStockPrice = useAction(api.marketData.fetchStockPrice);

    // Fetch prices for all holdings
    useEffect(() => {
        const fetchPrices = async () => {
            if (holdings.length === 0) return;

            setIsLoadingPrices(true);
            const pricePromises = holdings.map(async (holding) => {
                try {
                    const data = await fetchStockPrice({ ticker: holding.ticker });
                    return { ticker: holding.ticker, data };
                } catch (error) {
                    console.error(`Error fetching price for ${holding.ticker}:`, error);
                    return { ticker: holding.ticker, data: null };
                }
            });

            const results = await Promise.all(pricePromises);
            const newMarketData: Record<string, MarketData | null> = {};
            results.forEach(({ ticker, data }) => {
                newMarketData[ticker] = data;
            });
            setMarketData(newMarketData);
            setIsLoadingPrices(false);
        };

        fetchPrices();
    }, [holdings.length]); // Re-fetch when holdings count changes

    // Calculate totals using current prices
    const totalValue = holdings.reduce((sum, h) => {
        const market = marketData[h.ticker];
        const currentPrice = market?.currentPrice ?? h.avgCost;
        return sum + h.shares * currentPrice;
    }, 0);

    const totalCost = holdings.reduce((sum, h) => sum + h.shares * h.avgCost, 0);

    const handleDelete = (id: Id<"holdings">) => {
        setDeleteConfirm(id);
    };

    const confirmDelete = async () => {
        if (deleteConfirm) {
            await deleteHolding({ id: deleteConfirm });
            setDeleteConfirm(null);
        }
    };

    return (
        <PageWrapper
            title="My Holdings"
            subtitle="Manage your assets and view AI performance tracking"
        >
            {/* Add Button */}
            <div className="flex justify-end gap-3 mb-6">
                <button
                    onClick={() => setIsImportOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 border border-cyan-500 text-cyan-400 rounded-lg hover:bg-cyan-500/10 transition-colors"
                >
                    <span>📁</span>
                    <span>Import CSV</span>
                </button>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors"
                >
                    <span>+</span>
                    <span>Add New Asset</span>
                </button>
            </div>

            {/* Summary Cards */}
            <SummaryCards
                totalValue={totalValue}
                totalCost={totalCost}
                holdingsCount={holdings.length}
            />

            {/* Holdings Table */}
            <HoldingsTable
                holdings={holdings}
                marketData={marketData}
                onDelete={handleDelete}
            />

            {isLoadingPrices && holdings.length > 0 && (
                <div className="mt-4 text-center text-gray-400 text-sm">
                    Loading market data...
                </div>
            )}

            {/* Add Modal */}
            <AddHoldingModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />

            {/* Import CSV Modal */}
            <ImportCSVModal
                isOpen={isImportOpen}
                onClose={() => setIsImportOpen(false)}
            />

            {/* Delete Confirmation Modal */}
            {deleteConfirm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-[#151b2b] rounded-xl border border-gray-800 p-6 max-w-sm mx-4">
                        <h3 className="text-lg font-semibold text-white mb-2">
                            Delete Holding?
                        </h3>
                        <p className="text-gray-400 mb-6">
                            Are you sure you want to delete this holding? This action cannot be
                            undone.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setDeleteConfirm(null)}
                                className="flex-1 px-4 py-2 rounded-lg border border-gray-700 text-gray-300 hover:bg-gray-800 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="flex-1 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </PageWrapper>
    );
}
