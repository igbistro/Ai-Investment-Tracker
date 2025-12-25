# Design Document: AI-Powered Portfolio Reports

## Overview

This feature adds automated portfolio analysis and report generation to the investment tracker. The system analyzes holdings with current market data to calculate performance metrics, assess risk and diversification, generate actionable recommendations, and create persistent reports that users can review over time.

The design follows a layered architecture:
1. **Analysis Layer**: Pure calculation functions for metrics, diversification, and risk
2. **Report Generation Layer**: Orchestrates analysis and creates report documents
3. **Data Layer**: Convex queries and mutations for report persistence
4. **UI Layer**: React components for displaying reports and triggering generation

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Reports Page UI                       │
│  (ReportsList, ReportCard, Generate Button)                 │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                   Convex Reports Functions                   │
│  (generateReport, getReports, getReportById)                │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    Analysis Functions                        │
│  (calculateMetrics, calculateDiversification,               │
│   generateRecommendations, determineStatus)                 │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│              Holdings + Market Data (Finnhub)               │
└─────────────────────────────────────────────────────────────┘
```

## Components and Interfaces

### Data Models

```typescript
// Portfolio Metrics
interface PortfolioMetrics {
  totalValue: number;
  totalCost: number;
  totalGainLoss: number;
  totalGainLossPercent: number;
  diversificationScore: number;
  riskLevel: "Low" | "Medium" | "High";
  avgVolatility: number;
}

// Holding Performance
interface HoldingPerformance {
  ticker: string;
  companyName: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
  currentValue: number;
  gainLoss: number;
  gainLossPercent: number;
  portfolioWeight: number;
}

// Report Status
type ReportStatus = "Active" | "Bullish" | "Bearish" | "Neutral" | "High Risk";

// Report Document (stored in database)
interface Report {
  _id: Id<"reports">;
  portfolioId: Id<"portfolios">;
  title: string;
  summary: string;
  generatedAt: number;
  status: ReportStatus;
  metrics: {
    totalGainLoss: number;
    totalGainLossPercent: number;
    diversificationScore: number;
    riskLevel: "Low" | "Medium" | "High";
  };
  topPerformers: Array<{
    ticker: string;
    gainPercent: number;
  }>;
  underPerformers: Array<{
    ticker: string;
    lossPercent: number;
  }>;
  recommendations: string[];
}
```

### Analysis Functions (convex/analysis.ts)

```typescript
// Calculate all portfolio metrics
export function calculatePortfolioMetrics(
  holdings: Holding[],
  marketData: Record<string, MarketData>
): PortfolioMetrics {
  // Calculate total value and cost
  // Calculate gain/loss
  // Calculate diversification score
  // Calculate risk level from volatility
  // Return metrics object
}

// Calculate diversification score (0-100)
export function calculateDiversification(
  holdingPerformances: HoldingPerformance[]
): number {
  // Use Herfindahl-Hirschman Index (HHI)
  // HHI = sum of squared portfolio weights
  // Convert to 0-100 scale: (1 - HHI) * 100
  // Higher score = more diversified
}

// Generate recommendations based on analysis
export function generateRecommendations(
  metrics: PortfolioMetrics,
  holdingPerformances: HoldingPerformance[]
): string[] {
  // Apply recommendation rules
  // Return array of 1-5 recommendations
  // No duplicates
}

// Determine report status
export function determineStatus(metrics: PortfolioMetrics): ReportStatus {
  // High risk takes priority
  // Then bullish/bearish based on performance
  // Default to neutral or active
}

// Calculate holding performances
export function calculateHoldingPerformances(
  holdings: Holding[],
  marketData: Record<string, MarketData>
): HoldingPerformance[] {
  // For each holding, calculate current value, gain/loss, weight
  // Use avgCost as fallback if market data missing
}
```

### Report Generation Functions (convex/reports.ts)

```typescript
// Generate a new report
export const generateReport = action({
  args: {},
  handler: async (ctx) => {
    // 1. Get portfolio (first one for now)
    // 2. Get all holdings
    // 3. Fetch market data for each holding
    // 4. Calculate holding performances
    // 5. Calculate portfolio metrics
    // 6. Generate recommendations
    // 7. Determine status
    // 8. Create report title and summary
    // 9. Insert report into database
    // 10. Return report ID
  }
});

// Get all reports (sorted by date, newest first)
export const getReports = query({
  handler: async (ctx) => {
    // Query reports table
    // Order by generatedAt descending
    // Return array
  }
});

// Get single report by ID
export const getReportById = query({
  args: { reportId: v.id("reports") },
  handler: async (ctx, args) => {
    // Get report by ID
    // Return report or null
  }
});
```

### UI Components

#### ReportsList Component (components/reports/ReportsList.tsx)

```typescript
interface ReportsListProps {
  reports: Report[];
}

export function ReportsList({ reports }: ReportsListProps) {
  // Map reports to ReportCard components
  // Display in grid layout
  // Show empty state if no reports
}
```

#### ReportCard Component (components/reports/ReportCard.tsx)

```typescript
interface ReportCardProps {
  report: Report;
}

export function ReportCard({ report }: ReportCardProps) {
  // Display report title
  // Show status badge with color coding
  // Display generation date (formatted)
  // Show summary preview
  // Display key metrics
  // Show top performers
  // List recommendations
}
```

#### Reports Page (app/reports/page.tsx)

```typescript
export default function ReportsPage() {
  // Query reports using useQuery
  // State for loading during generation
  // Generate report button with loading state
  // Display ReportsList
  // Handle errors
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Holding Gain/Loss Calculation
*For any* holding with shares, avgCost, and currentPrice, the gain/loss in dollars SHALL equal (currentPrice - avgCost) × shares, and the gain/loss percentage SHALL equal ((currentPrice - avgCost) / avgCost) × 100.
**Validates: Requirements 1.1, 1.2, 1.3, 1.4**

### Property 2: Value Formatting
*For any* calculated currency or percentage value, the formatted output SHALL have exactly 2 decimal places.
**Validates: Requirements 1.5, 1.6**

### Property 3: Diversification Score Bounds
*For any* portfolio, the diversification score SHALL be between 0 and 100 inclusive, with single-holding portfolios scoring 0.
**Validates: Requirements 2.1, 2.2**

### Property 4: Diversification Monotonicity
*For any* two portfolios with the same total value, the portfolio with more equal distribution of holdings SHALL have a higher diversification score.
**Validates: Requirements 2.3**

### Property 5: Performance Ranking
*For any* portfolio with N holdings, the top performers list SHALL contain min(3, N) holdings sorted by gain percentage descending, and underperformers list SHALL contain min(3, N) holdings sorted by loss percentage ascending.
**Validates: Requirements 3.1, 3.2, 3.3**

### Property 6: Ranking Determinism
*For any* portfolio with holdings that have equal performance, the ranking SHALL be consistent across multiple executions.
**Validates: Requirements 3.4**

### Property 7: Risk Level Assignment
*For any* portfolio with average volatility V, the risk level SHALL be "Low" if V < 2%, "Medium" if 2% ≤ V ≤ 5%, and "High" if V > 5%.
**Validates: Requirements 4.1, 4.2, 4.3, 4.4**

### Property 8: Report Completeness
*For any* generated report, it SHALL include all required fields: portfolioId, title, summary, generatedAt, status, metrics, topPerformers, and recommendations.
**Validates: Requirements 5.1, 5.2, 5.3, 5.4, 5.5, 5.6**

### Property 9: Recommendation Bounds and Uniqueness
*For any* generated report, the recommendations array SHALL contain between 1 and 5 unique strings (no duplicates).
**Validates: Requirements 6.6, 6.7**

### Property 10: Diversification Recommendation Rule
*For any* portfolio with diversification score < 40, the recommendations SHALL include a recommendation about diversification.
**Validates: Requirements 6.1**

### Property 11: Concentration Recommendation Rule
*For any* portfolio where any holding represents > 40% of total value, the recommendations SHALL include a rebalancing recommendation mentioning that specific ticker.
**Validates: Requirements 6.2**

### Property 12: Profit-Taking Recommendation Rule
*For any* portfolio with total gain > 15%, the recommendations SHALL include a recommendation about taking profits.
**Validates: Requirements 6.3**

### Property 13: Review Recommendation Rule
*For any* portfolio with total loss > 10%, the recommendations SHALL include a recommendation about reviewing underperforming positions.
**Validates: Requirements 6.4**

### Property 14: Volatility Recommendation Rule
*For any* portfolio with average volatility > 5%, the recommendations SHALL include a recommendation about monitoring positions.
**Validates: Requirements 6.5**

### Property 15: Status Determination
*For any* portfolio, the report status SHALL be "High Risk" if risk level is "High", "Bullish" if gain > 10% and risk not "High", "Bearish" if loss > 5% and risk not "High", "Neutral" if performance is between -5% and +10% and risk not "High", otherwise "Active".
**Validates: Requirements 7.1, 7.2, 7.3, 7.4, 7.5**

### Property 16: Report Sorting
*For any* list of reports, they SHALL be sorted by generatedAt in descending order (newest first).
**Validates: Requirements 8.1**

### Property 17: Report Retrieval
*For any* valid report ID, the system SHALL return that report's complete data, and for any invalid ID, the system SHALL return null.
**Validates: Requirements 8.2, 8.3**

### Property 18: Fallback Price Handling
*For any* holding without market data, the system SHALL use avgCost as the current price for all calculations.
**Validates: Requirements 10.1**

### Property 19: Invalid Data Handling
*For any* portfolio containing holdings with invalid ticker data, the system SHALL skip those holdings and continue processing the remaining valid holdings.
**Validates: Requirements 10.4**

### Property 20: Report Display Fields
*For any* report rendered in the UI, the rendered output SHALL contain the report's title, date, status badge, and summary preview.
**Validates: Requirements 9.2**

## Error Handling

### Market Data Failures
- If Finnhub API is unavailable, use avgCost as fallback for currentPrice
- Log warning but continue report generation
- Display note in report that some prices may be stale

### Empty Portfolio
- If portfolio has no holdings, return error: "Cannot generate report for empty portfolio"
- Display user-friendly message in UI
- Suggest adding holdings first

### Network Timeouts
- Set 10-second timeout for report generation
- If exceeded, display: "Report generation is taking longer than expected. Please try again."
- Cancel in-progress operations

### Invalid Data
- Skip holdings with invalid tickers (log warning)
- Skip holdings with zero or negative shares
- Continue processing remaining valid holdings

### Database Errors
- Catch and log database insertion errors
- Display: "Failed to save report. Please try again."
- Don't leave partial data in database

## Testing Strategy

### Unit Tests
- Test each calculation function with known inputs/outputs
- Test edge cases: empty arrays, single holding, equal values
- Test recommendation rules individually
- Test status determination logic
- Test formatting functions (2 decimal places)

### Property-Based Tests
- Use a property-based testing library (fast-check for TypeScript)
- Configure each test to run minimum 100 iterations
- Tag each test with: **Feature: phase4-ai-reports, Property {number}: {property_text}**

**Property Test Examples:**
- Generate random portfolios and verify diversification score is 0-100
- Generate random holdings and verify gain/loss calculations
- Generate random metrics and verify status determination follows rules
- Generate random portfolios and verify recommendation count is 1-5
- Generate random portfolios and verify no duplicate recommendations

### Integration Tests
- Test full report generation flow with real database
- Test report retrieval and sorting
- Test UI components with mock data
- Test error handling with simulated failures

### Manual Testing
- Generate reports with various portfolio compositions
- Verify UI displays correctly
- Test with missing market data
- Test with empty portfolio
- Verify reports persist across page refreshes
