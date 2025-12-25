import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
    calculateHoldingPerformances,
    type Holding,
    type MarketData,
} from './analysis';

describe('Analysis Functions - Property Tests', () => {
    /**
     * Feature: phase4-ai-reports, Property 1: Holding Gain/Loss Calculation
     * Validates: Requirements 1.1, 1.2, 1.3, 1.4
     * 
     * For any holding with shares, avgCost, and currentPrice, the gain/loss in dollars
     * SHALL equal (currentPrice - avgCost) × shares, and the gain/loss percentage
     * SHALL equal ((currentPrice - avgCost) / avgCost) × 100.
     */
    it('Property 1: Holding gain/loss calculations are correct', () => {
        fc.assert(
            fc.property(
                // Generate random holdings
                fc.array(
                    fc.record({
                        ticker: fc.string({ minLength: 1, maxLength: 5 }).map(s => s.toUpperCase()),
                        companyName: fc.string({ minLength: 1, maxLength: 50 }),
                        shares: fc.float({ min: Math.fround(0.01), max: Math.fround(10000), noNaN: true }),
                        avgCost: fc.float({ min: Math.fround(0.01), max: Math.fround(10000), noNaN: true }),
                    }),
                    { minLength: 1, maxLength: 20 }
                ),
                // Generate random market data
                fc.float({ min: Math.fround(0.01), max: Math.fround(10), noNaN: true }),
                (holdings, priceMultiplier) => {
                    // Create market data with prices
                    const marketData: Record<string, MarketData> = {};
                    for (const holding of holdings) {
                        marketData[holding.ticker] = {
                            currentPrice: holding.avgCost * priceMultiplier,
                            dayChange: 0,
                            dayChangePercent: 0,
                            high: 0,
                            low: 0,
                            open: 0,
                            previousClose: 0,
                        };
                    }

                    const performances = calculateHoldingPerformances(holdings, marketData);

                    // Verify each holding's calculations
                    for (let i = 0; i < holdings.length; i++) {
                        const holding = holdings[i];
                        const performance = performances[i];
                        const currentPrice = marketData[holding.ticker].currentPrice;

                        // Calculate expected values
                        const expectedGainLoss = (currentPrice - holding.avgCost) * holding.shares;
                        const expectedGainLossPercent = ((currentPrice - holding.avgCost) / holding.avgCost) * 100;

                        // Allow small floating point tolerance
                        const tolerance = 0.01;

                        expect(Math.abs(performance.gainLoss - expectedGainLoss)).toBeLessThan(tolerance);
                        expect(Math.abs(performance.gainLossPercent - expectedGainLossPercent)).toBeLessThan(tolerance);
                        expect(performance.currentPrice).toBe(currentPrice);
                        expect(performance.currentValue).toBeCloseTo(currentPrice * holding.shares, 2);
                    }
                }
            ),
            { numRuns: 100 }
        );
    });

    /**
     * Test fallback behavior when market data is missing
     * Validates: Requirements 10.1
     */
    it('Property 1 (Edge Case): Uses avgCost as fallback when market data is missing', () => {
        fc.assert(
            fc.property(
                fc.array(
                    fc.record({
                        ticker: fc.string({ minLength: 1, maxLength: 5 }).map(s => s.toUpperCase()),
                        companyName: fc.string({ minLength: 1, maxLength: 50 }),
                        shares: fc.float({ min: Math.fround(0.01), max: Math.fround(10000), noNaN: true }),
                        avgCost: fc.float({ min: Math.fround(0.01), max: Math.fround(10000), noNaN: true }),
                    }),
                    { minLength: 1, maxLength: 20 }
                ),
                (holdings) => {
                    // No market data provided
                    const marketData: Record<string, MarketData | null> = {};
                    for (const holding of holdings) {
                        marketData[holding.ticker] = null;
                    }

                    const performances = calculateHoldingPerformances(holdings, marketData);

                    // When market data is missing, currentPrice should equal avgCost
                    for (let i = 0; i < holdings.length; i++) {
                        const holding = holdings[i];
                        const performance = performances[i];

                        expect(performance.currentPrice).toBe(holding.avgCost);
                        expect(performance.gainLoss).toBeCloseTo(0, 2);
                        expect(performance.gainLossPercent).toBeCloseTo(0, 2);
                    }
                }
            ),
            { numRuns: 100 }
        );
    });

    /**
     * Test portfolio weight calculation
     * Validates: Requirements 1.1, 1.2
     */
    it('Property 1 (Additional): Portfolio weights sum to 100%', () => {
        fc.assert(
            fc.property(
                fc.array(
                    fc.record({
                        ticker: fc.string({ minLength: 1, maxLength: 5 }).map(s => s.toUpperCase()),
                        companyName: fc.string({ minLength: 1, maxLength: 50 }),
                        shares: fc.float({ min: Math.fround(0.01), max: Math.fround(10000), noNaN: true }),
                        avgCost: fc.float({ min: Math.fround(0.01), max: Math.fround(10000), noNaN: true }),
                    }),
                    { minLength: 1, maxLength: 20 }
                ),
                fc.float({ min: Math.fround(0.01), max: Math.fround(10), noNaN: true }),
                (holdings, priceMultiplier) => {
                    const marketData: Record<string, MarketData> = {};
                    for (const holding of holdings) {
                        marketData[holding.ticker] = {
                            currentPrice: holding.avgCost * priceMultiplier,
                            dayChange: 0,
                            dayChangePercent: 0,
                            high: 0,
                            low: 0,
                            open: 0,
                            previousClose: 0,
                        };
                    }

                    const performances = calculateHoldingPerformances(holdings, marketData);

                    // Sum of all portfolio weights should be 100%
                    const totalWeight = performances.reduce((sum, p) => sum + p.portfolioWeight, 0);
                    expect(totalWeight).toBeCloseTo(100, 1);
                }
            ),
            { numRuns: 100 }
        );
    });
});
