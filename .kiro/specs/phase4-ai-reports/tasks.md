# Implementation Plan: Phase 4 AI-Powered Portfolio Reports

## Overview

Implement automated portfolio analysis and report generation with actionable recommendations. This builds on the existing portfolio and market data features to provide insights and track performance over time.

## Tasks

- [x] 1. Update database schema for reports
  - Add metrics, topPerformers, underPerformers fields to reports table
  - _Requirements: 5.2, 5.3_

- [x] 2. Create analysis utility functions
  - [x] 2.1 Implement calculateHoldingPerformances function
    - Calculate current value, gain/loss, portfolio weight for each holding
    - Handle missing market data by using avgCost as fallback
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 10.1_
  
  - [x] 2.2 Write property test for holding calculations
    - **Property 1: Holding Gain/Loss Calculation**
    - **Validates: Requirements 1.1, 1.2, 1.3, 1.4**
  
  - [x] 2.3 Implement calculateDiversification function
    - Use Herfindahl-Hirschman Index formula
    - Return score between 0-100
    - Handle single holding edge case (return 0)
    - _Requirements: 2.1, 2.2, 2.3_
  
  - [ ]* 2.4 Write property test for diversification scoring
    - **Property 3: Diversification Score Bounds**
    - **Property 4: Diversification Monotonicity**
    - **Validates: Requirements 2.1, 2.2, 2.3**
  
  - [x] 2.5 Implement calculatePortfolioMetrics function
    - Calculate total value, cost, gain/loss, gain/loss %
    - Calculate average volatility from market data
    - Determine risk level based on volatility thresholds
    - Format all values to 2 decimal places
    - _Requirements: 1.1, 1.2, 1.5, 1.6, 4.1, 4.2, 4.3, 4.4_
  
  - [ ]* 2.6 Write property test for portfolio metrics
    - **Property 2: Value Formatting**
    - **Property 7: Risk Level Assignment**
    - **Validates: Requirements 1.5, 1.6, 4.1, 4.2, 4.3, 4.4**

- [x] 3. Implement recommendation engine
  - [x] 3.1 Create generateRecommendations function
    - Check diversification score < 40 → add diversification recommendation
    - Check any holding > 40% → add rebalancing recommendation with ticker
    - Check portfolio gain > 15% → add profit-taking recommendation
    - Check portfolio loss > 10% → add review recommendation
    - Check volatility > 5% → add monitoring recommendation
    - Return 1-5 unique recommendations
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7_
  
  - [ ]* 3.2 Write property tests for recommendation rules
    - **Property 9: Recommendation Bounds and Uniqueness**
    - **Property 10: Diversification Recommendation Rule**
    - **Property 11: Concentration Recommendation Rule**
    - **Property 12: Profit-Taking Recommendation Rule**
    - **Property 13: Review Recommendation Rule**
    - **Property 14: Volatility Recommendation Rule**
    - **Validates: Requirements 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7**
  
  - [x] 3.3 Implement determineStatus function
    - Priority 1: Risk level "High" → "High Risk"
    - Priority 2: Gain > 10% → "Bullish"
    - Priority 3: Loss > 5% → "Bearish"
    - Priority 4: Performance -5% to +10% → "Neutral"
    - Default: "Active"
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_
  
  - [ ]* 3.4 Write property test for status determination
    - **Property 15: Status Determination**
    - **Validates: Requirements 7.1, 7.2, 7.3, 7.4, 7.5**

- [x] 4. Implement performance ranking
  - [x] 4.1 Create rankPerformers function
    - Sort holdings by gain/loss percentage
    - Return top 3 performers (or all if < 3 holdings)
    - Return bottom 3 underperformers (or all if < 3 holdings)
    - Handle ties deterministically
    - _Requirements: 3.1, 3.2, 3.3, 3.4_
  
  - [ ]* 4.2 Write property test for ranking
    - **Property 5: Performance Ranking**
    - **Property 6: Ranking Determinism**
    - **Validates: Requirements 3.1, 3.2, 3.3, 3.4**

- [x] 5. Checkpoint - Test analysis functions
  - Ensure all analysis functions work correctly
  - Verify edge cases are handled
  - Ask user if any adjustments needed

- [x] 6. Create report generation backend
  - [x] 6.1 Implement generateReport action in convex/reports.ts
    - Get first portfolio (single portfolio pattern)
    - Get all holdings for portfolio
    - Fetch market data for each holding using existing fetchStockPrice
    - Calculate holding performances
    - Calculate portfolio metrics
    - Rank performers
    - Generate recommendations
    - Determine status
    - Create report title and summary
    - Insert report into database
    - Return report ID
    - Handle errors gracefully (empty portfolio, network failures)
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 10.1, 10.2, 10.4_
  
  - [ ]* 6.2 Write property test for report generation
    - **Property 8: Report Completeness**
    - **Validates: Requirements 5.1, 5.2, 5.3, 5.4, 5.5, 5.6**
  
  - [x] 6.3 Implement getReports query
    - Query all reports from database
    - Sort by generatedAt descending (newest first)
    - Return array (empty if no reports)
    - _Requirements: 8.1, 8.4_
  
  - [ ]* 6.4 Write property test for report sorting
    - **Property 16: Report Sorting**
    - **Validates: Requirements 8.1**
  
  - [x] 6.5 Implement getReportById query
    - Query report by ID
    - Return report or null if not found
    - _Requirements: 8.2, 8.3_
  
  - [ ]* 6.6 Write property test for report retrieval
    - **Property 17: Report Retrieval**
    - **Validates: Requirements 8.2, 8.3**

- [x] 7. Checkpoint - Test backend functions
  - Test report generation with sample portfolio
  - Verify reports are stored correctly
  - Test retrieval and sorting
  - Ask user if any adjustments needed

- [x] 8. Create UI components
  - [x] 8.1 Create ReportCard component
    - Display report title, date, status badge
    - Show summary preview
    - Display key metrics (gain/loss, diversification, risk)
    - Show top performers
    - List recommendations
    - Use color coding for status badges
    - _Requirements: 9.2_
  
  - [ ]* 8.2 Write property test for report card rendering
    - **Property 20: Report Display Fields**
    - **Validates: Requirements 9.2**
  
  - [x] 8.3 Create ReportsList component
    - Map reports to ReportCard components
    - Display in grid layout
    - Show empty state if no reports
    - _Requirements: 9.1, 9.6_
  
  - [x] 8.4 Update app/reports/page.tsx
    - Query reports using useQuery(api.reports.getReports)
    - Add "Generate Report" button
    - Implement report generation with loading state
    - Handle errors with user-friendly messages
    - Integrate ReportsList component
    - _Requirements: 9.1, 9.3, 9.4, 9.5, 9.6_

- [x] 9. Add error handling and edge cases
  - [x] 9.1 Handle empty portfolio scenario
    - Show message: "Add holdings to generate reports"
    - Disable generate button if no holdings
    - _Requirements: 10.2_
  
  - [x] 9.2 Handle market data failures
    - Use avgCost as fallback for missing prices
    - Log warnings for debugging
    - Continue report generation
    - _Requirements: 10.1_
  
  - [x] 9.3 Handle invalid ticker data
    - Skip invalid holdings
    - Continue processing valid holdings
    - Log warnings
    - _Requirements: 10.4_
  
  - [ ]* 9.4 Write property tests for error handling
    - **Property 18: Fallback Price Handling**
    - **Property 19: Invalid Data Handling**
    - **Validates: Requirements 10.1, 10.4**

- [x] 10. Final checkpoint and polish
  - Test full end-to-end flow
  - Generate reports with various portfolio compositions
  - Verify all metrics display correctly
  - Verify recommendations are actionable
  - Test error scenarios
  - Ensure reports persist across page refreshes
  - Ask user for final review

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each property test should run minimum 100 iterations
- Use fast-check library for property-based testing
- All analysis functions should be pure (no side effects)
- Report generation is the only function that modifies database
- Color coding: Green for positive gains, Red for losses, Yellow for neutral
