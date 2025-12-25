# Design Document: Phase 2 Portfolio Management

## Overview

This phase implements the core portfolio management functionality, allowing users to add, view, and delete stock holdings. The UI matches the design mockups with a summary section and holdings table.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Portfolio Page                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Summary Cards                           │   │
│  │  [Total Value] [Holdings Count]                     │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Holdings Table                          │   │
│  │  Ticker | Company | QTY | Avg Cost | Total | Actions│   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                   Convex Backend                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ getHoldings  │  │ addHolding   │  │deleteHolding │      │
│  │   (query)    │  │  (mutation)  │  │  (mutation)  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

## Components and Interfaces

### File Structure

```
app/portfolio/
  └── page.tsx              # Portfolio page with holdings

components/
  └── portfolio/
      ├── HoldingsTable.tsx  # Table displaying all holdings
      ├── AddHoldingModal.tsx # Modal form for adding holdings
      └── SummaryCards.tsx    # Portfolio summary cards

convex/
  └── holdings.ts            # Convex functions for holdings
```

### Convex Functions

```typescript
// convex/holdings.ts

// Query: Get all holdings
export const getHoldings = query({
  handler: async (ctx) => {
    return await ctx.db.query("holdings").collect();
  },
});

// Mutation: Add a new holding
export const addHolding = mutation({
  args: {
    ticker: v.string(),
    companyName: v.string(),
    shares: v.number(),
    avgCost: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("holdings", {
      ...args,
      portfolioId: /* default portfolio */,
      createdAt: Date.now(),
    });
  },
});

// Mutation: Delete a holding
export const deleteHolding = mutation({
  args: { id: v.id("holdings") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
```

### Component Interfaces

```typescript
// Holding type from Convex
interface Holding {
  _id: Id<"holdings">;
  ticker: string;
  companyName: string;
  shares: number;
  avgCost: number;
  createdAt: number;
}

// HoldingsTable props
interface HoldingsTableProps {
  holdings: Holding[];
  onDelete: (id: Id<"holdings">) => void;
}

// AddHoldingModal props
interface AddHoldingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// SummaryCards props
interface SummaryCardsProps {
  totalValue: number;
  holdingsCount: number;
}
```

## Data Models

Holdings table (already defined in schema):
```typescript
holdings: {
  portfolioId: Id<"portfolios">,
  ticker: string,           // e.g., "AAPL"
  companyName: string,      // e.g., "Apple Inc."
  shares: number,           // e.g., 50
  avgCost: number,          // Purchase price per share, e.g., 145.00
  createdAt: number,        // Timestamp
}
```

Calculated fields (in UI):
- Total Value = shares × avgCost

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system.*

### Property 1: Holdings Persistence
*For any* valid holding data submitted through the Add_Form, the holding SHALL appear in the Holdings_Table after submission.
**Validates: Requirements 2.4, 2.5**

### Property 2: Total Value Calculation
*For any* set of holdings, the Total Value SHALL equal the sum of (shares × avgCost) for each holding.
**Validates: Requirements 1.4, 4.2**

### Property 3: Delete Removes Holding
*For any* holding that is deleted, it SHALL no longer appear in the Holdings_Table or be included in Total Value calculations.
**Validates: Requirements 3.3, 3.4**

### Property 4: Form Validation
*For any* submission with empty ticker, zero/negative shares, or zero/negative avgCost, the Add_Form SHALL reject the submission.
**Validates: Requirements 2.6**

## Error Handling

- Empty form fields: Show inline validation errors
- Network errors: Show toast notification with retry option
- Delete confirmation: Require explicit confirmation before deletion

## Testing Strategy

### Unit Tests
- Total value calculation with various holdings
- Form validation for required fields
- Empty state rendering

### Property-Based Tests
- Total value always equals sum of individual holding values
- Adding then deleting a holding returns to original state
