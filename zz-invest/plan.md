# Implementation Plan

## 1. Project Overview

Implement automated portfolio analysis and report generation features using the existing codebase infrastructure (Convex backend, Next.js frontend, Finnhub market data).

## 2. Architecture

### Data Flow

```
Holdings (DB) + Market Data (Finnhub API)
  ↓
Analysis Engine (calculates metrics)
  ↓
Recommendation Engine (generates insights)
  ↓
Report Generator (persists to DB)
  ↓
Reports UI (displays results)
```

### New Components

- **Backend:** [`convex/analysis.ts`](convex/analysis.ts) - Pure calculation functions
- **Backend:** [`convex/reports.ts`](convex/reports.ts) - Queries/mutations for reports
- **Frontend:** [`components/reports/ReportsList.tsx`](components/reports/ReportsList.tsx) - Report listing
- **Frontend:** [`components/reports/ReportCard.tsx`](components/reports/ReportCard.tsx) - Individual report display
- **Frontend:** [`app/reports/page.tsx`](app/reports/page.tsx) - Main reports page (modify existing)

### Modified Components

- **Database:** [`convex/schema.ts`](convex/schema.ts) - Extend reports table with metrics field

## 3. Implementation Phases

### Phase 1: Database Schema Extension (30 min)

**Goal:** Prepare data model for detailed reports

**Tasks:**

1. Update [`convex/schema.ts`](convex/schema.ts) reports table:
   - Add `metrics` field (object with portfolio stats)
   - Add `topPerformers` field (array)
   - Add `recommendations` field (array)
2. Verify schema compiles with `npx convex dev`

**Deliverable:** Extended schema ready for new report structure

### Phase 2: Analysis Engine (2-3 hours)

**Goal:** Build core calculation logic

**File:** [`convex/analysis.ts`](convex/analysis.ts) (new)

**Tasks:**

1. Implement `calculatePortfolioMetrics()`:
   - Total gain/loss calculation
   - Individual holding performance
   - Volatility calculation from dayChangePercent
2. Implement `calculateDiversification()`:
   - Calculate each holding's % of portfolio
   - Score based on distribution (0-100 scale)
3. Implement `determineStatus()`:
   - Map metrics to report status enum
4. Implement `generateRecommendations()`:
   - Apply 5 recommendation rules from requirements
   - Return prioritized array

**Testing:** Unit test each function with sample data in Convex dashboard

**Deliverable:** Working analysis engine with all calculation functions

### Phase 3: Report Generation Backend (1-2 hours)

**Goal:** Create reports and persist to database

**File:** [`convex/reports.ts`](convex/reports.ts) (new)

**Tasks:**

1. Implement `analyzePortfolio(portfolioId)` mutation:
   - Fetch all holdings for portfolio
   - Fetch current market prices for each ticker
   - Call analysis engine functions
   - Return complete analysis object
2. Implement `generateReport(portfolioId)` mutation:
   - Run portfolio analysis
   - Create report document in DB
   - Return report ID
3. Implement `getReports()` query:
   - Fetch all reports ordered by generatedAt DESC
4. Implement `getReportById(reportId)` query:
   - Fetch single report with full details

**Testing:** Use Convex dashboard to test report generation with existing holdings

**Deliverable:** Backend API for report creation and retrieval

### Phase 4: Reports UI Components (2-3 hours)

**Goal:** Build user interface for viewing reports

**File:** [`components/reports/ReportCard.tsx`](components/reports/ReportCard.tsx) (new)

**Tasks:**

1. Create report card component:
   - Display title, date, status badge
   - Show key metrics (gain/loss, diversification, risk)
   - List top performers
   - Display recommendations
   - Style with existing theme (dark mode, cyan accents)

**File:** [`components/reports/ReportsList.tsx`](components/reports/ReportsList.tsx) (new)

**Tasks:**

1. Create reports list component:
   - Grid layout for report cards
   - Empty state message
   - Loading state
   - Error handling

**Testing:** Create mock data and verify rendering

**Deliverable:** Reusable report display components

### Phase 5: Reports Page Integration (1-2 hours)

**Goal:** Complete the reports page functionality

**File:** [`app/reports/page.tsx`](app/reports/page.tsx) (modify)

**Tasks:**

1. Replace placeholder with full implementation:
   - Add "Generate Report" button
   - Wire up report generation mutation
   - Integrate ReportsList component
   - Add loading/error states
   - Handle successful generation feedback
2. Add automatic refresh after report generation

**Testing:** End-to-end test from portfolio page → generate report → view results

**Deliverable:** Fully functional reports page

### Phase 6: Polish & Error Handling (1 hour)

**Goal:** Ensure production-ready quality

**Tasks:**

1. Add comprehensive error handling:
   - Network failures
   - Missing market data
   - Invalid portfolio state
2. Add user feedback:
   - Success toast after report generation
   - Loading indicators
   - Error messages
3. Verify edge cases:
   - Empty portfolio
   - Single holding
   - Market data unavailable
4. Format all numbers and dates consistently
5. Add TypeScript types for all new code

**Testing:** Manual testing of all error scenarios

**Deliverable:** Production-ready implementation

## 4. Testing Strategy

### Manual Test Cases

**Test 1: Basic Report Generation**

1. Navigate to [`/portfolio`](app/portfolio/page.tsx)
2. Ensure 3+ holdings exist with different tickers
3. Navigate to [`/reports`](app/reports/page.tsx)
4. Click "Generate Report"
5. Verify report appears with calculated metrics
6. Verify recommendations are actionable

**Test 2: Edge Cases**

1. Generate report with only 1 holding → verify no crash
2. Generate report with no holdings → verify helpful error message
3. Generate report with invalid ticker → verify fallback to avgCost
4. Refresh page → verify reports persist

**Test 3: UI/UX**

1. Verify status badges use correct colors
2. Verify currency formatting (2 decimals)
3. Verify percentage formatting (2 decimals, sign)
4. Verify dates display in user's timezone
5. Verify loading states appear correctly

## 5. Timeline Estimate

- Phase 1: 30 minutes
- Phase 2: 2-3 hours
- Phase 3: 1-2 hours
- Phase 4: 2-3 hours
- Phase 5: 1-2 hours
- Phase 6: 1 hour

**Total: 8-12 hours** (1-2 development days)

## 6. Risk Mitigation

**Risk:** Market data API rate limits
**Mitigation:** Cache prices, implement exponential backoff

**Risk:** Complex calculations causing slow report generation
**Mitigation:** Implement calculations in analysis.ts (fast), avoid N+1 queries

**Risk:** Database schema changes breaking existing code
**Mitigation:** Schema is additive only, existing reports table fields unchanged

## 7. Rollout Strategy

1. Deploy backend changes first (schema, reports.ts, analysis.ts)
2. Verify backend functions work in Convex dashboard
3. Deploy frontend changes
4. Test end-to-end in production
5. Monitor for errors in first 24 hours

## 8. Success Criteria

Implementation is complete when:

- ✅ All acceptance criteria in [`requirements.md`](requirements.md) are met
- ✅ All 4 testing gates pass
- ✅ No console errors during normal usage
- ✅ Reports persist correctly across sessions
- ✅ UI matches existing design system
- ✅ Error handling covers all edge cases

## 9. Future Enhancements (Out of Scope)

- Historical report comparison
- Export reports to PDF
- Email report notifications
- Custom recommendation rules
- Advanced charting/visualizations
- Portfolio optimization suggestions
