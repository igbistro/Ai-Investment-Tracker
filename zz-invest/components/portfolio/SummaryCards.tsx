interface SummaryCardsProps {
    totalValue: number;
    totalCost: number;
    holdingsCount: number;
}

export function SummaryCards({ totalValue, totalCost, holdingsCount }: SummaryCardsProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(value);
    };

    const gainLoss = totalValue - totalCost;
    const gainLossPercent = totalCost > 0 ? ((gainLoss / totalCost) * 100) : 0;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {/* Total Value Card */}
            <div className="bg-[#151b2b] rounded-xl p-6 border border-gray-800">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm">TOTAL VALUE</span>
                    <span className="text-gray-500">💰</span>
                </div>
                <p className="text-3xl font-bold text-white">{formatCurrency(totalValue)}</p>
            </div>

            {/* Day's Gain/Loss Card */}
            <div className="bg-[#151b2b] rounded-xl p-6 border border-gray-800">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm">TOTAL GAIN/LOSS</span>
                    <span className="text-gray-500">📈</span>
                </div>
                <p
                    className={`text-3xl font-bold ${gainLoss > 0
                            ? "text-green-400"
                            : gainLoss < 0
                                ? "text-red-400"
                                : "text-white"
                        }`}
                >
                    {gainLoss >= 0 ? "+" : ""}
                    {formatCurrency(gainLoss)}
                </p>
                <p
                    className={`text-sm mt-1 ${gainLoss > 0
                            ? "text-green-400"
                            : gainLoss < 0
                                ? "text-red-400"
                                : "text-gray-400"
                        }`}
                >
                    {gainLoss >= 0 ? "+" : ""}
                    {gainLossPercent.toFixed(2)}%
                </p>
            </div>

            {/* Holdings Count Card */}
            <div className="bg-[#151b2b] rounded-xl p-6 border border-gray-800">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm">HOLDINGS</span>
                    <span className="text-gray-500">📊</span>
                </div>
                <p className="text-3xl font-bold text-white">{holdingsCount}</p>
                <p className="text-gray-400 text-sm mt-1">Active assets</p>
            </div>
        </div>
    );
}
