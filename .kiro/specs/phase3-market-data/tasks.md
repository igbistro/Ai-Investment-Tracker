# Implementation Plan: Phase 3 Market Data Integration

## Overview

Add real-time stock prices from Finnhub API to the portfolio.

## Tasks

- [x] 1. Create Finnhub API integration
  - Create Convex action to fetch stock quotes
  - Add error handling for API failures
  - _Requirements: 1.2_

- [x] 2. Update HoldingsTable to show prices
  - Add Price column with current market price
  - Add Day CHG column with color coding (green/red)
  - Update Total Value to use current price
  - _Requirements: 1.1, 1.2, 2.1, 2.2, 2.3, 3.2_

- [x] 3. Update SummaryCards with real data
  - Calculate Total Value using current prices
  - Add Day's Gain/Loss card
  - Color code gains (green) and losses (red)
  - _Requirements: 3.1, 4.1, 4.2, 4.3, 4.4_

- [x] 4. Add price fetching to Portfolio page
  - Fetch prices for all holdings on page load
  - Handle loading states
  - Handle API errors gracefully
  - _Requirements: 1.3, 3.3_

- [x] 5. Checkpoint - Test market data
  - Verify prices display correctly
  - Check color coding works
  - Test with invalid ticker
  - Ask user if any adjustments needed

## Notes

- Prices fetched on-demand, not stored in database
- Free tier: 60 calls/minute should be plenty for personal use
