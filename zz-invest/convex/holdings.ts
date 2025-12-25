import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Get all holdings
export const getHoldings = query({
    handler: async (ctx) => {
        return await ctx.db.query("holdings").collect();
    },
});

// Add a new holding
export const addHolding = mutation({
    args: {
        ticker: v.string(),
        companyName: v.string(),
        shares: v.number(),
        avgCost: v.number(),
    },
    handler: async (ctx, args) => {
        // Validation
        if (!args.ticker.trim()) {
            throw new Error("Ticker is required");
        }
        if (!args.companyName.trim()) {
            throw new Error("Company name is required");
        }
        if (args.shares <= 0) {
            throw new Error("Shares must be greater than 0");
        }
        if (args.avgCost <= 0) {
            throw new Error("Average cost must be greater than 0");
        }

        // For now, we'll create a mock portfolioId
        // In a real app, this would come from the authenticated user's portfolio
        const portfolios = await ctx.db.query("portfolios").collect();
        let portfolioId;

        if (portfolios.length === 0) {
            // Create a default portfolio if none exists
            portfolioId = await ctx.db.insert("portfolios", {
                name: "My Portfolio",
                createdAt: Date.now(),
            });
        } else {
            portfolioId = portfolios[0]._id;
        }

        return await ctx.db.insert("holdings", {
            portfolioId,
            ticker: args.ticker.toUpperCase().trim(),
            companyName: args.companyName.trim(),
            shares: args.shares,
            avgCost: args.avgCost,
            createdAt: Date.now(),
        });
    },
});

// Bulk add holdings (for CSV import)
export const bulkAddHoldings = mutation({
    args: {
        holdings: v.array(
            v.object({
                ticker: v.string(),
                companyName: v.string(),
                shares: v.number(),
                avgCost: v.number(),
            })
        ),
    },
    handler: async (ctx, args) => {
        // Get or create portfolio
        const portfolios = await ctx.db.query("portfolios").collect();
        let portfolioId;

        if (portfolios.length === 0) {
            portfolioId = await ctx.db.insert("portfolios", {
                name: "My Portfolio",
                createdAt: Date.now(),
            });
        } else {
            portfolioId = portfolios[0]._id;
        }

        // Insert all holdings
        const results = [];
        for (const holding of args.holdings) {
            try {
                const id = await ctx.db.insert("holdings", {
                    portfolioId,
                    ticker: holding.ticker.toUpperCase().trim(),
                    companyName: holding.companyName.trim(),
                    shares: holding.shares,
                    avgCost: holding.avgCost,
                    createdAt: Date.now(),
                });
                results.push({ success: true, ticker: holding.ticker, id });
            } catch (error) {
                results.push({
                    success: false,
                    ticker: holding.ticker,
                    error: error instanceof Error ? error.message : "Unknown error",
                });
            }
        }

        return results;
    },
});

// Delete a holding
export const deleteHolding = mutation({
    args: { id: v.id("holdings") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.id);
    },
});
