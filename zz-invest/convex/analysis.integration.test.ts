import { describe, it, expect } from 'vitest';
import {
    calculateHoldingPerformances,
    calculatePortfolioMetrics,
    generateRecommendations,
    determineStatus,
    rankPerformers,
    type Holding,
    type MarketData,
} from './analysis';

describe('Analysis Functions - Integration Tests', () => {
    it('should calculate complete portfolio analysis', () => {
        // Sample holdings
        const holdings: Holding[] = [
            { ticker: 'AAPL', companyName: 'Apple Inc.', shares: 10, avgCost: 150 },
            { ticker: 'GOOGL', companyName: 'Alphabet Inc.', shares: 5, avgCost: 2800 },
            { ticker: 'TSLA', companyName: 'Tesla Inc.', shares: 8, avgCost: 200 },
        ];

        // Sample market data
        const marketData: Record<string, MarketData> = {
            'AAPL': {
                currentPrice: 180,
                dayChange: 5,
                dayChangePercent: 2.8,
                high: 182,
                low: 178,
                open: 179,
                previousClose: 175,
            },
            'GOOGL': {
                currentPrice: 2900,
                dayChange: 50,
                dayChangePercent: 1.8,
                high: 2920,
                low: 2880,
                open: 2890,
                previousClose: 2850,
            },
            'TSLA': {
                currentPrice: 250,
                dayChange: 10,
                dayChangePercent: 4.2,
                high: 255,
                low: 245,
                open: 248,
                previousClose: 240,
            },
        };

        // Test holding performances
        const performances = calculateHoldingPerformances(holdings, marketData);
        expect(performances).toHaveLength(3);
        expect(performances[0].ticker).toBe('AAPL');
        expect(performances[0].gainLoss).toBeGreaterThan(0); // Should have gains

        // Test portfolio metrics
        const metrics = calculatePortfolioMetrics(holdings, marketData);
        expect(metrics.totalValue).toBeGreaterThan(0);
        expect(metrics.totalCost).toBeGreaterThan(0);
        expect(metrics.diversificationScore).toBeGreaterThanOrEqual(0);
        expect(metrics.diversificationScore).toBeLessThanOrEqual(100);
        expect(['Low', 'Medium', 'High']).toContain(metrics.riskLevel);

        // Test recommendations
        const recommendations = generateRecommendations(metrics, performances);
        expect(recommendations.length).toBeGreaterThanOrEqual(1);
        expect(recommendations.length).toBeLessThanOrEqual(5);

        // Test status determination
        const status = determineStatus(metrics);
        expect(['Active', 'Bullish', 'Bearish', 'Neutral', 'High Risk']).toContain(status);

        // Test performance ranking
        const ranking = rankPerformers(performances);
        expect(ranking.topPerformers.length).toBeGreaterThan(0);
        expect(ranking.underPerformers.length).toBeGreaterThan(0);
        expect(ranking.topPerformers.length).toBeLessThanOrEqual(3);
        expect(ranking.underPerformers.length).toBeLessThanOrEqual(3);
    });

    it('should handle empty portfolio gracefully', () => {
        const holdings: Holding[] = [];
        const marketData: Record<string, MarketData> = {};

        const performances = calculateHoldingPerformances(holdings, marketData);
        expect(performances).toHaveLength(0);

        const metrics = calculatePortfolioMetrics(holdings, marketData);
        expect(metrics.totalValue).toBe(0);
        expect(metrics.totalCost).toBe(0);
        expect(metrics.diversificationScore).toBe(0);
    });

    it('should handle missing market data with fallback', () => {
        const holdings: Holding[] = [
            { ticker: 'AAPL', companyName: 'Apple Inc.', shares: 10, avgCost: 150 },
        ];

        const marketData: Record<string, MarketData | null> = {
            'AAPL': null, // Missing market data
        };

        const performances = calculateHoldingPerformances(holdings, marketData);
        expect(performances[0].currentPrice).toBe(150); // Should use avgCost
        expect(performances[0].gainLoss).toBe(0);
        expect(performances[0].gainLossPercent).toBe(0);
    });

    it('should generate correct recommendations for concentrated portfolio', () => {
        const holdings: Holding[] = [
            { ticker: 'AAPL', companyName: 'Apple Inc.', shares: 100, avgCost: 150 },
            { ticker: 'GOOGL', companyName: 'Alphabet Inc.', shares: 1, avgCost: 2800 },
        ];

        const marketData: Record<string, MarketData> = {
            'AAPL': {
                currentPrice: 150,
                dayChange: 0,
                dayChangePercent: 0,
                high: 150,
                low: 150,
                open: 150,
                previousClose: 150,
            },
            'GOOGL': {
                currentPrice: 2800,
                dayChange: 0,
                dayChangePercent: 0,
                high: 2800,
                low: 2800,
                open: 2800,
                previousClose: 2800,
            },
        };

        const performances = calculateHoldingPerformances(holdings, marketData);
        const metrics = calculatePortfolioMetrics(holdings, marketData);
        const recommendations = generateRecommendations(metrics, performances);

        // Should recommend diversification and rebalancing
        const hasConcentrationWarning = recommendations.some(
            r => r.includes('diversif') || r.includes('rebalanc')
        );
        expect(hasConcentrationWarning).toBe(true);
    });
});
