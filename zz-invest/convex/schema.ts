import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    users: defineTable({
        email: v.string(),
        name: v.string(),
        createdAt: v.number(),
    }).index("by_email", ["email"]),

    portfolios: defineTable({
        userId: v.optional(v.string()),
        name: v.string(),
        createdAt: v.number(),
    }).index("by_user", ["userId"]),

    holdings: defineTable({
        portfolioId: v.id("portfolios"),
        ticker: v.string(),
        companyName: v.string(),
        shares: v.number(),
        avgCost: v.number(),
        createdAt: v.number(),
    }).index("by_portfolio", ["portfolioId"]),

    reports: defineTable({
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
    }).index("by_portfolio", ["portfolioId"]),
});
