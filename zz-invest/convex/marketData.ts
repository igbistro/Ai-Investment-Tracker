import { action } from "./_generated/server";
import { v } from "convex/values";

// Search for stock symbols
export const searchSymbols = action({
    args: { query: v.string() },
    handler: async (ctx, args) => {
        const apiKey = process.env.FINNHUB_API_KEY;

        if (!apiKey) {
            throw new Error("FINNHUB_API_KEY not configured");
        }

        if (args.query.length < 1) {
            return [];
        }

        try {
            const response = await fetch(
                `https://finnhub.io/api/v1/search?q=${encodeURIComponent(args.query)}&token=${apiKey}`
            );

            if (!response.ok) {
                throw new Error(`Finnhub API error: ${response.status}`);
            }

            const data = await response.json();

            // Return top 10 results
            return (data.result || []).slice(0, 10).map((item: any) => ({
                symbol: item.symbol,
                description: item.description,
                type: item.type,
            }));
        } catch (error) {
            console.error(`Error searching symbols:`, error);
            return [];
        }
    },
});

// Fetch stock quote from Finnhub
export const fetchStockPrice = action({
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
                currentPrice: data.c,      // Current price
                dayChange: data.d,          // Change
                dayChangePercent: data.dp,  // Percent change
                high: data.h,               // High
                low: data.l,                // Low
                open: data.o,               // Open
                previousClose: data.pc,     // Previous close
            };
        } catch (error) {
            console.error(`Error fetching price for ${args.ticker}:`, error);
            return null;
        }
    },
});
