# Design Document: Phase 3 Market Data Integration

## Overview

This phase integrates Finnhub API to fetch real-time stock prices and display them in the portfolio.

## Architecture

Portfolio Page fetches holdings, then enriches each with real-time price data from Finnhub API via Convex actions.

## Components and Interfaces

### Finnhub API Response

```typescript
interface FinnhubQuote {
  c: number;  // Current price
  dp: number; // Percent change
}
```

### Convex Functions

```typescript
// Action: Fetch stock price from Finnhub
export const fetchStockPrice = action({
  args: { ticker: v.string() },
  handler: async (ctx, args) => {
    const response = await fetch(
      `https://finnhub.io/api/v1/quote?symbol=${args.ticker}&token=${process.env.FINNHUB_API_KEY}`
    );
    const data = await response.json();
    return {
      currentPrice: data.c,
      dayChangePercent: data.dp,
    };
  },
});
```

## Correctness Properties

### Property 1: Total Value uses current prices
*For any* holding with current price, Total Value SHALL equal shares × currentPrice.
**Validates: Requirements 3.2**

### Property 2: Gain/Loss Calculation
*For any* holding, gain/loss SHALL equal (currentPrice × shares) - (avgCost × shares).
**Validates: Requirements 4.2**

## Error Handling

- API errors: Show avgCost as fallback
- Invalid tickers: Display "N/A"
- Rate limits: Cache prices briefly

## Testing Strategy

Unit tests for calculations, integration tests for API calls.
