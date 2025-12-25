# Requirements Contract

## 1. Scope

Build automated investment analysis and reporting features for the existing portfolio tracker.

**In Scope:**

- Automated portfolio analysis based on market data and holding performance
- Report generation with insights and recommendations
- Risk assessment and diversification scoring
- Performance metrics calculation

**Out of Scope:**

- Machine learning models or predictive algorithms
- Real-time streaming data (use polling/refresh)
- Multi-user authentication (use existing single portfolio pattern)
- Tax reporting or compliance features

## 2. Functional Requirements

### FR1: Portfolio Analysis Engine

**Description:** Analyze portfolio performance and calculate key metrics.

**Acceptance Criteria:**

- [ ] Calculate total portfolio gain/loss (absolute $ and %)
- [ ] Calculate individual holding gain/loss per position
- [ ] Calculate portfolio diversification score (0-100)
- [ ] Identify top 3 performing holdings by % gain
- [ ] Identify top 3 underperforming holdings by % loss
- [ ] Calculate portfolio risk level (Low/Medium/High) based on volatility

**Data Requirements:**

- Input: holdings from database + current market prices from Finnhub
- Output: [`PortfolioAnalysis`](convex/schema.ts) object

### FR2: Report Generation

**Description:** Generate structured investment reports with insights.

**Acceptance Criteria:**

- [ ] Create new report document in database
- [ ] Report includes: portfolio status, top holdings, recommendations
- [ ] Report status determined by analysis (Bullish/Bearish/Neutral/High Risk)
- [ ] Reports sorted by generation date (newest first)
- [ ] User can view report list on reports page
- [ ] User can view individual report details

**Data Schema:**

```
Report {
  portfolioId: Id<"portfolios">
  title: string
  summary: string (max 500 chars)
  generatedAt: number
  status: "Active" | "Bullish" | "Bearish" | "Neutral" | "High Risk"
  metrics: {
    totalGainLoss: number
    totalGainLossPercent: number
    diversificationScore: number
    riskLevel: "Low" | "Medium" | "High"
  }
  topPerformers: Array<{ticker, gainPercent}>
  recommendations: Array<string> (max 5)
}
```

### FR3: Recommendation Engine

**Description:** Generate actionable recommendations based on portfolio analysis.

**Rules:**

1. If diversification score < 40: "Consider diversifying - portfolio is concentrated"
2. If any holding > 40% of portfolio: "Rebalance - [TICKER] represents [X]% of portfolio"
3. If portfolio gain > 15%: "Consider taking profits on high performers"
4. If portfolio loss > 10%: "Review underperforming positions for potential rebalancing"
5. If volatility high (dayChangePercent avg > 5%): "High volatility detected - monitor positions closely"

**Acceptance Criteria:**

- [ ] Generate 1-5 recommendations per report
- [ ] Each recommendation is actionable and specific
- [ ] Recommendations prioritized by importance
- [ ] No duplicate recommendations in same report

### FR4: Reports Page UI

**Description:** Display generated reports in user interface.

**Acceptance Criteria:**

- [ ] Show list of all reports (most recent first)
- [ ] Each report card shows: title, date, status badge, summary preview
- [ ] "Generate Report" button triggers new report creation
- [ ] Loading state shown during report generation
- [ ] Error handling if report generation fails
- [ ] Empty state if no reports exist

## 3. Non-Functional Requirements

### NFR1: Performance

- Report generation must complete within 10 seconds
- Market data fetching must complete within 5 seconds per holding
- UI must remain responsive during async operations

### NFR2: Data Accuracy

- All currency values formatted to 2 decimal places
- Percentages formatted to 2 decimal places
- Zero-value or missing prices handled gracefully

### NFR3: Error Handling

- Network failures must show user-friendly error messages
- Invalid ticker data must not crash report generation
- Missing market data uses avgCost as fallback

## 4. Technical Specifications

### Backend Functions (Convex)

**File:** [`convex/reports.ts`](convex/reports.ts) (new file)

```
analyzePortfolio(portfolioId): Promise<AnalysisResult>
generateReport(portfolioId): Promise<Id<"reports">>
getReports(): Promise<Report[]>
getReportById(reportId): Promise<Report | null>
```

**File:** [`convex/analysis.ts`](convex/analysis.ts) (new file)

```
calculatePortfolioMetrics(holdings, marketData): PortfolioMetrics
calculateDiversification(holdings): number
generateRecommendations(analysis): string[]
determineStatus(metrics): ReportStatus
```

### Frontend Components

**File:** [`components/reports/ReportsList.tsx`](components/reports/ReportsList.tsx) (new file)

- Display all reports in grid/list
- Status badge with color coding
- Date formatting

**File:** [`components/reports/ReportCard.tsx`](components/reports/ReportCard.tsx) (new file)

- Single report preview
- Expandable details
- Metrics visualization

**File:** [`app/reports/page.tsx`](app/reports/page.tsx) (modify existing)

- Replace stub with full implementation
- Add "Generate Report" button
- Integrate ReportsList component

## 5. Definition of Done

A requirement is considered complete when:

1. ✅ Code implements acceptance criteria
2. ✅ Manual testing confirms expected behavior
3. ✅ Error cases handled gracefully
4. ✅ TypeScript types defined correctly
5. ✅ No console errors in browser
6. ✅ Data persists correctly in database

## 6. Testing Gates

**Gate 1: Backend Functions**

```bash
# Manual verification in Convex dashboard
# Test each function with sample data
```

**Gate 2: Report Generation**

```bash
npm run dev
# Create holdings → Generate report → Verify data in database
```

**Gate 3: UI Integration**

```bash
npm run dev
# Navigate to /reports → Generate report → View results
```

**Gate 4: End-to-End**

```bash
# Full workflow:
# 1. Add 3+ holdings with different tickers
# 2. Wait for market data to load
# 3. Generate report
# 4. Verify metrics are calculated correctly
# 5. Verify recommendations appear
# 6. Verify report persists after refresh
```

## 7. Assumptions

1. Finnhub API key is configured and has sufficient quota
2. Portfolio has at least 1 holding before report generation
3. Market data is available for all tickers (fallback to avgCost if not)
4. Single portfolio per user (existing pattern)
5. Reports are view-only (no editing after generation)

## 8. Dependencies

- Existing: [`convex/holdings.ts`](convex/holdings.ts)
- Existing: [`convex/marketData.ts`](convex/marketData.ts)
- Existing: [`convex/schema.ts`](convex/schema.ts)
- External: Finnhub API (already integrated)
- External: Convex backend (already configured)

## 9. Success Metrics

- User can generate report in < 3 clicks
- Report contains at least 3 actionable recommendations
- All portfolio metrics display correctly
- Zero crashes during report generation
- Reports persist across browser sessions
