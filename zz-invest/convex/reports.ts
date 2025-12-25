import { action, query, mutation, internalQuery, internalMutation, internalAction } from "./_generated/server";
import { v } from "convex/values";
import { internal } from "./_generated/api";
import {
    calculateHoldingPerformances,
    calculatePortfolioMetrics,
    generateRecommendations,
    determineStatus,
    rankPerformers,
    type Holding,
    type MarketData,
} from "./analysis";

/**
 * Generate a new portfolio report
 * Fetches holdings, market data, calculates metrics, and saves report
 */
export const generateReport = action({
    args: {},
    handler: async (ctx): Promise<any> => {
        try {
            // 1. Get first portfolio (single portfolio pattern)
            const portfolios: any[] = await ctx.runQuery(internal.reports.getFirstPortfolio);

            if (!portfolios || portfolios.length === 0) {
                throw new Error("No portfolio found. Please create a portfolio first.");
            }

            const portfolio: any = portfolios[0];

            // 2. Get all holdings for portfolio
            const holdings = await ctx.runQuery(internal.reports.getHoldingsByPortfolio, {
                portfolioId: portfolio._id,
            });

            if (!holdings || holdings.length === 0) {
                throw new Error("Cannot generate report for empty portfolio. Please add holdings first.");
            }

            // 3. Fetch market data for each holding
            const marketData: Record<string, MarketData | null> = {};

            for (const holding of holdings) {
                try {
                    const data = await ctx.runAction(internal.reports.fetchStockPriceInternal, {
                        ticker: holding.ticker,
                    });
                    marketData[holding.ticker] = data;
                } catch (error) {
                    console.warn(`Failed to fetch market data for ${holding.ticker}:`, error);
                    marketData[holding.ticker] = null; // Will use avgCost as fallback
                }
            }

            // 4. Calculate holding performances
            const holdingPerformances = calculateHoldingPerformances(holdings, marketData);

            // 5. Calculate portfolio metrics
            const metrics = calculatePortfolioMetrics(holdings, marketData);

            // 6. Rank performers
            const ranking = rankPerformers(holdingPerformances);

            // 7. Generate recommendations
            const recommendations = generateRecommendations(metrics, holdingPerformances);

            // 8. Determine status
            const status = determineStatus(metrics);

            // 9. Create report title and summary
            const date = new Date();
            const title = `Portfolio Report - ${date.toLocaleDateString()}`;
            const summary = `Your portfolio is ${status.toLowerCase()} with a ${metrics.totalGainLossPercent >= 0 ? 'gain' : 'loss'
                } of ${Math.abs(metrics.totalGainLossPercent).toFixed(2)}%. Diversification score: ${metrics.diversificationScore.toFixed(0)
                }/100. Risk level: ${metrics.riskLevel}.`;

            // 10. Insert report into database
            const reportId: any = await ctx.runMutation(internal.reports.insertReport, {
                portfolioId: portfolio._id,
                title,
                summary,
                generatedAt: Date.now(),
                status,
                metrics: {
                    totalGainLoss: metrics.totalGainLoss,
                    totalGainLossPercent: metrics.totalGainLossPercent,
                    diversificationScore: metrics.diversificationScore,
                    riskLevel: metrics.riskLevel,
                },
                topPerformers: ranking.topPerformers,
                underPerformers: ranking.underPerformers,
                recommendations,
            });

            return reportId;
        } catch (error) {
            console.error("Error generating report:", error);
            throw error;
        }
    },
});

/**
 * Internal query to get first portfolio
 */
export const getFirstPortfolio = internalQuery({
    handler: async (ctx) => {
        return await ctx.db.query("portfolios").collect();
    },
});

/**
 * Internal query to get holdings by portfolio
 */
export const getHoldingsByPortfolio = internalQuery({
    args: { portfolioId: v.id("portfolios") },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("holdings")
            .withIndex("by_portfolio", (q) => q.eq("portfolioId", args.portfolioId))
            .collect();
    },
});

/**
 * Internal action to fetch stock price (wrapper for marketData.fetchStockPrice)
 */
export const fetchStockPriceInternal = internalAction({
    args: { ticker: v.string() },
    handler: async (ctx, args) => {
        const apiKey = process.env.FINNHUB_API_KEY;

        if (!apiKey) {
            throw new Error("FINNHUB_API_KEY not configured");
        }

        try {
            const response = await fetch(
                `https://finnhub.io/api/v1/quote?symbol=${args.ticker}&token=${apiKey}`
            );

            if (!response.ok) {
                throw new Error(`Finnhub API error: ${response.status}`);
            }

            const data = await response.json();

            // Finnhub returns 0 for invalid tickers
            if (data.c === 0) {
                return null;
            }

            return {
                currentPrice: data.c,
                dayChange: data.d,
                dayChangePercent: data.dp,
                high: data.h,
                low: data.l,
                open: data.o,
                previousClose: data.pc,
            };
        } catch (error) {
            console.error(`Error fetching price for ${args.ticker}:`, error);
            return null;
        }
    },
});

/**
 * Internal mutation to insert report
 */
export const insertReport = internalMutation({
    args: {
        portfolioId: v.id("portfolios"),
        title: v.string(),
        summary: v.string(),
        generatedAt: v.number(),
        status: v.union(
            v.literal("Active"),
            v.literal("Bullish"),
            v.literal("Bearish"),
            v.literal("Neutral"),
            v.literal("High Risk")
        ),
        metrics: v.object({
            totalGainLoss: v.number(),
            totalGainLossPercent: v.number(),
            diversificationScore: v.number(),
            riskLevel: v.union(
                v.literal("Low"),
                v.literal("Medium"),
                v.literal("High")
            ),
        }),
        topPerformers: v.array(
            v.object({
                ticker: v.string(),
                gainPercent: v.number(),
            })
        ),
        underPerformers: v.array(
            v.object({
                ticker: v.string(),
                lossPercent: v.number(),
            })
        ),
        recommendations: v.array(v.string()),
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("reports", args);
    },
});

/**
 * Get all reports sorted by date (newest first)
 */
export const getReports = query({
    handler: async (ctx) => {
        const reports = await ctx.db.query("reports").collect();

        // Sort by generatedAt descending (newest first)
        return reports.sort((a, b) => b.generatedAt - a.generatedAt);
    },
});

/**
 * Get single report by ID
 */
export const getReportById = query({
    args: { reportId: v.id("reports") },
    handler: async (ctx, args) => {
        return await ctx.db.get(args.reportId);
    },
});

/**
 * Delete a report by ID
 */
export const deleteReport = mutation({
    args: { reportId: v.id("reports") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.reportId);
    },
});
