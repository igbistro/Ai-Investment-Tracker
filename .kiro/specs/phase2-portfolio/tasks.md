# Implementation Plan: Phase 2 Portfolio Management

## Overview

Small, incremental tasks to build the portfolio management features - viewing, adding, and deleting holdings.

## Tasks

- [x] 1. Create Convex holdings functions
  - Create getHoldings query to fetch all holdings
  - Create addHolding mutation with validation
  - Create deleteHolding mutation
  - _Requirements: 2.4, 3.3_

- [x] 2. Create SummaryCards component
  - Display Total Value card
  - Display Holdings Count card
  - Calculate totals from holdings data
  - _Requirements: 4.1, 4.2, 4.3_

- [x] 3. Create HoldingsTable component
  - Display table with columns: Ticker, Company, QTY, Avg Cost, Total Value
  - Add delete button for each row
  - Show empty state when no holdings
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 3.1_

- [x] 4. Create AddHoldingModal component
  - Build modal with form fields: ticker, company name, shares, avg cost
  - Add form validation (required fields, positive numbers)
  - Connect to addHolding mutation
  - _Requirements: 2.2, 2.3, 2.4, 2.6_

- [x] 5. Wire up Portfolio page
  - Add "Add New Asset" button
  - Integrate SummaryCards, HoldingsTable, AddHoldingModal
  - Connect to Convex queries and mutations
  - _Requirements: 1.1, 2.1, 2.5_

- [x] 6. Add delete confirmation
  - Show confirmation dialog before deleting
  - Handle delete action
  - _Requirements: 3.2, 3.3, 3.4_

- [x] 7. Checkpoint - Test portfolio features
  - Add a few test holdings
  - Verify totals calculate correctly
  - Test delete functionality
  - Ask user if any adjustments needed

## Notes

- We'll skip authentication for now (personal use)
- Holdings will use a default/mock portfolioId
- Real-time updates via Convex subscriptions
