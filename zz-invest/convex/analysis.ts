// Analysis utility functions for portfolio reports

export interface Holding {
    ticker: string;
    companyName: string;
    shares: number;
    avgCost: number;
}

export interface MarketData {
    currentPrice: number;
    dayChange: number;
    dayChangePercent: number;
    high: number;
    low: number;
    open: number;
    previousClose: number;
}

export interface HoldingPerformance {
    ticker: string;
    companyName: string;
    shares: number;
    avgCost: number;
    currentPrice: number;
    currentValue: number;
    gainLoss: number;
    gainLossPercent: number;
    portfolioWeight: number;
}

export interface PortfolioMetrics {
    totalValue: number;
    totalCost: number;
    totalGainLoss: number;
    totalGainLossPercent: number;
    diversificationScore: number;
    riskLevel: "Low" | "Medium" | "High";
    avgVolatility: number;
}

/**
 * Calculate performance metrics for each holding
 * Uses avgCost as fallback if market data is missing
 */
export function calculateHoldingPerformances(
    holdings: Holding[],
    marketData: Record<string, MarketData | null>
): HoldingPerformance[] {
    // Calculate total portfolio value first for weight calculation
    let totalPortfolioValue = 0;
    const performances: HoldingPerformance[] = [];

    // First pass: calculate values
    for (const holding of holdings) {
        const market = marketData[holding.ticker];
        const currentPrice = market?.currentPrice ?? holding.avgCost;
        const currentValue = currentPrice * holding.shares;
        totalPortfolioValue += currentValue;

        const cost = holding.avgCost * holding.shares;
        const gainLoss = currentValue - cost;
        const gainLossPercent = (gainLoss / cost) * 100;

        performances.push({
            ticker: holding.ticker,
            companyName: holding.companyName,
            shares: holding.shares,
            avgCost: holding.avgCost,
            currentPrice,
            currentValue,
            gainLoss,
            gainLossPercent,
            portfolioWeight: 0, // Will be calculated in second pass
        });
    }

    // Second pass: calculate portfolio weights
    for (const performance of performances) {
        performance.portfolioWeight = totalPortfolioValue > 0
            ? (performance.currentValue / totalPortfolioValue) * 100
            : 0;
    }

    return performances;
}

/**
 * Calculate diversification score using Herfindahl-Hirschman Index (HHI)
 * Returns a score between 0 and 100, where higher = more diversified
 * Single holding portfolios return 0
 */
export function calculateDiversification(
    holdingPerformances: HoldingPerformance[]
): number {
    // Single holding edge case
    if (holdingPerformances.length <= 1) {
        return 0;
    }

    // Calculate HHI: sum of squared portfolio weights (as decimals, not percentages)
    let hhi = 0;
    for (const performance of holdingPerformances) {
        const weightDecimal = performance.portfolioWeight / 100;
        hhi += weightDecimal * weightDecimal;
    }

    // Convert to 0-100 scale: (1 - HHI) * 100
    // Higher score = more diversified
    const diversificationScore = (1 - hhi) * 100;

    return diversificationScore;
}

/**
 * Calculate comprehensive portfolio metrics
 * Formats all values to 2 decimal places
 */
export function calculatePortfolioMetrics(
    holdings: Holding[],
    marketData: Record<string, MarketData | null>
): PortfolioMetrics {
    // Calculate holding performances first
    const holdingPerformances = calculateHoldingPerformances(holdings, marketData);

    // Calculate totals
    let totalValue = 0;
    let totalCost = 0;
    let totalVolatility = 0;
    let validVolatilityCount = 0;

    for (let i = 0; i < holdingPerformances.length; i++) {
        const performance = holdingPerformances[i];
        totalValue += performance.currentValue;
        totalCost += performance.avgCost * performance.shares;

        // Calculate volatility from market data
        const market = marketData[performance.ticker];
        if (market && market.dayChangePercent !== undefined) {
            totalVolatility += Math.abs(market.dayChangePercent);
            validVolatilityCount++;
        }
    }

    // Calculate gain/loss
    const totalGainLoss = totalValue - totalCost;
    const totalGainLossPercent = totalCost > 0 ? (totalGainLoss / totalCost) * 100 : 0;

    // Calculate average volatility
    const avgVolatility = validVolatilityCount > 0 ? totalVolatility / validVolatilityCount : 0;

    // Determine risk level based on volatility thresholds
    let riskLevel: "Low" | "Medium" | "High";
    if (avgVolatility < 2) {
        riskLevel = "Low";
    } else if (avgVolatility <= 5) {
        riskLevel = "Medium";
    } else {
        riskLevel = "High";
    }

    // Calculate diversification score
    const diversificationScore = calculateDiversification(holdingPerformances);

    // Format all values to 2 decimal places
    return {
        totalValue: parseFloat(totalValue.toFixed(2)),
        totalCost: parseFloat(totalCost.toFixed(2)),
        totalGainLoss: parseFloat(totalGainLoss.toFixed(2)),
        totalGainLossPercent: parseFloat(totalGainLossPercent.toFixed(2)),
        diversificationScore: parseFloat(diversificationScore.toFixed(2)),
        riskLevel,
        avgVolatility: parseFloat(avgVolatility.toFixed(2)),
    };
}

/**
 * Generate actionable recommendations based on portfolio analysis
 * Returns 1-5 unique recommendations
 */
export function generateRecommendations(
    metrics: PortfolioMetrics,
    holdingPerformances: HoldingPerformance[]
): string[] {
    const recommendations: string[] = [];

    // Rule 1: Check diversification score < 40
    if (metrics.diversificationScore < 40) {
        recommendations.push(
            "Consider diversifying your portfolio to reduce concentration risk. Your current diversification score is low."
        );
    }

    // Rule 2: Check any holding > 40% of portfolio
    for (const holding of holdingPerformances) {
        if (holding.portfolioWeight > 40) {
            recommendations.push(
                `Consider rebalancing ${holding.ticker} which represents ${holding.portfolioWeight.toFixed(1)}% of your portfolio.`
            );
        }
    }

    // Rule 3: Check portfolio gain > 15%
    if (metrics.totalGainLossPercent > 15) {
        recommendations.push(
            "Your portfolio has strong gains. Consider taking some profits to lock in returns."
        );
    }

    // Rule 4: Check portfolio loss > 10%
    if (metrics.totalGainLossPercent < -10) {
        recommendations.push(
            "Review your underperforming positions and consider whether they still align with your investment thesis."
        );
    }

    // Rule 5: Check volatility > 5%
    if (metrics.avgVolatility > 5) {
        recommendations.push(
            "High volatility detected. Monitor your positions closely and consider risk management strategies."
        );
    }

    // Ensure we return 1-5 unique recommendations
    // Remove duplicates (shouldn't happen with current logic, but safety check)
    const uniqueRecommendations = Array.from(new Set(recommendations));

    // Return at most 5 recommendations
    return uniqueRecommendations.slice(0, 5);
}

export type ReportStatus = "Active" | "Bullish" | "Bearish" | "Neutral" | "High Risk";

/**
 * Determine report status based on portfolio metrics
 * Priority order: High Risk > Bullish > Bearish > Neutral > Active
 */
export function determineStatus(metrics: PortfolioMetrics): ReportStatus {
    // Priority 1: Risk level "High" → "High Risk"
    if (metrics.riskLevel === "High") {
        return "High Risk";
    }

    // Priority 2: Gain > 10% → "Bullish"
    if (metrics.totalGainLossPercent > 10) {
        return "Bullish";
    }

    // Priority 3: Loss > 5% → "Bearish"
    if (metrics.totalGainLossPercent < -5) {
        return "Bearish";
    }

    // Priority 4: Performance -5% to +10% → "Neutral"
    if (metrics.totalGainLossPercent >= -5 && metrics.totalGainLossPercent <= 10) {
        return "Neutral";
    }

    // Default: "Active"
    return "Active";
}

export interface PerformerRanking {
    topPerformers: Array<{ ticker: string; gainPercent: number }>;
    underPerformers: Array<{ ticker: string; lossPercent: number }>;
}

/**
 * Rank holdings by performance
 * Returns top 3 performers and bottom 3 underperformers
 * Handles ties deterministically by sorting by ticker name
 */
export function rankPerformers(
    holdingPerformances: HoldingPerformance[]
): PerformerRanking {
    // Sort by gain/loss percentage descending, then by ticker for determinism
    const sorted = [...holdingPerformances].sort((a, b) => {
        if (b.gainLossPercent !== a.gainLossPercent) {
            return b.gainLossPercent - a.gainLossPercent;
        }
        // Tie-breaker: sort by ticker alphabetically
        return a.ticker.localeCompare(b.ticker);
    });

    // Get top 3 performers (or all if < 3 holdings)
    const topCount = Math.min(3, sorted.length);
    const topPerformers = sorted.slice(0, topCount).map(p => ({
        ticker: p.ticker,
        gainPercent: parseFloat(p.gainLossPercent.toFixed(2)),
    }));

    // Get bottom 3 underperformers (or all if < 3 holdings)
    const bottomCount = Math.min(3, sorted.length);
    const underPerformers = sorted.slice(-bottomCount).reverse().map(p => ({
        ticker: p.ticker,
        lossPercent: parseFloat(p.gainLossPercent.toFixed(2)),
    }));

    return {
        topPerformers,
        underPerformers,
    };
}
