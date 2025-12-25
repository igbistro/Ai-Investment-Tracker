import { Id } from "../../convex/_generated/dataModel";

interface Holding {
    _id: Id<"holdings">;
    ticker: string;
    companyName: string;
    shares: number;
    avgCost: number;
    createdAt: number;
}

interface MarketData {
    currentPrice: number;
    dayChangePercent: number;
}

interface HoldingsTableProps {
    holdings: Holding[];
    marketData: Record<string, MarketData | null>;
    onDelete: (id: Id<"holdings">) => void;
}

export function HoldingsTable({ holdings, marketData, onDelete }: HoldingsTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(value);
    };

    const formatPercent = (value: number) => {
        const sign = value >= 0 ? "+" : "";
        return `${sign}${value.toFixed(2)}%`;
    };

    if (holdings.length === 0) {
        return (
            <div className="bg-[#151b2b] rounded-xl p-12 border border-gray-800 text-center">
                <div className="text-4xl mb-4">📈</div>
                <h3 className="text-xl font-semibold text-white mb-2">No holdings yet</h3>
                <p className="text-gray-400">
                    Add your first stock to start tracking your portfolio
                </p>
            </div>
        );
    }

    return (
        <div className="bg-[#151b2b] rounded-xl border border-gray-800 overflow-hidden">
            <div className="p-4 border-b border-gray-800">
                <h3 className="text-lg font-semibold text-white">Active Assets</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-800">
                            <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">
                                TICKER
                            </th>
                            <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">
                                COMPANY
                            </th>
                            <th className="text-right text-gray-400 text-sm font-medium px-6 py-4">
                                QTY
                            </th>
                            <th className="text-right text-gray-400 text-sm font-medium px-6 py-4">
                                AVG. COST
                            </th>
                            <th className="text-right text-gray-400 text-sm font-medium px-6 py-4">
                                PRICE
                            </th>
                            <th className="text-right text-gray-400 text-sm font-medium px-6 py-4">
                                DAY CHG
                            </th>
                            <th className="text-right text-gray-400 text-sm font-medium px-6 py-4">
                                TOTAL VALUE
                            </th>
                            <th className="text-right text-gray-400 text-sm font-medium px-6 py-4">
                                ACTIONS
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {holdings.map((holding) => {
                            const market = marketData[holding.ticker];
                            const currentPrice = market?.currentPrice ?? holding.avgCost;
                            const totalValue = holding.shares * currentPrice;
                            const dayChange = market?.dayChangePercent;

                            return (
                                <tr
                                    key={holding._id}
                                    className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors"
                                >
                                    <td className="px-6 py-4">
                                        <span className="font-semibold text-white">
                                            {holding.ticker}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-300">
                                        {holding.companyName}
                                    </td>
                                    <td className="px-6 py-4 text-right text-white">
                                        {holding.shares}
                                    </td>
                                    <td className="px-6 py-4 text-right text-gray-300">
                                        {formatCurrency(holding.avgCost)}
                                    </td>
                                    <td className="px-6 py-4 text-right text-white">
                                        {market ? formatCurrency(currentPrice) : "Loading..."}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        {dayChange !== undefined ? (
                                            <span
                                                className={
                                                    dayChange > 0
                                                        ? "text-green-400"
                                                        : dayChange < 0
                                                            ? "text-red-400"
                                                            : "text-gray-400"
                                                }
                                            >
                                                {formatPercent(dayChange)}
                                            </span>
                                        ) : (
                                            <span className="text-gray-500">--</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right font-semibold text-white">
                                        {formatCurrency(totalValue)}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => onDelete(holding._id)}
                                            className="text-red-400 hover:text-red-300 transition-colors"
                                            title="Delete holding"
                                        >
                                            🗑️
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            <div className="p-4 border-t border-gray-800 text-gray-400 text-sm">
                Showing {holdings.length} of {holdings.length} assets
            </div>
        </div>
    );
}
