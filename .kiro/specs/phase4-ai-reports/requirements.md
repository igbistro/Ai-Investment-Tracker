# Requirements Document: AI-Powered Portfolio Reports

## Introduction

This feature adds automated portfolio analysis and report generation capabilities to the investment tracker. The system will analyze portfolio performance, calculate key metrics, assess risk and diversification, and generate actionable recommendations for the user.

## Glossary

- **Portfolio_Analyzer**: The system component that calculates portfolio metrics and performance
- **Report_Generator**: The system component that creates and stores investment reports
- **Recommendation_Engine**: The system component that generates actionable investment recommendations
- **Diversification_Score**: A numeric value (0-100) representing portfolio concentration
- **Risk_Level**: A categorical assessment (Low/Medium/High) based on volatility
- **Market_Data**: Current stock prices and daily change percentages from Finnhub API
- **Holding**: A portfolio position with ticker, shares, and average cost
- **Report**: A generated document containing portfolio analysis, metrics, and recommendations

## Requirements

### Requirement 1: Portfolio Metrics Calculation

**User Story:** As an investor, I want to see my portfolio's performance metrics, so that I can understand how my investments are performing.

#### Acceptance Criteria

1. WHEN the Portfolio_Analyzer receives holdings and Market_Data, THE Portfolio_Analyzer SHALL calculate total portfolio gain/loss in dollars
2. WHEN the Portfolio_Analyzer receives holdings and Market_Data, THE Portfolio_Analyzer SHALL calculate total portfolio gain/loss as a percentage
3. WHEN the Portfolio_Analyzer receives a Holding and its Market_Data, THE Portfolio_Analyzer SHALL calculate individual holding gain/loss in dollars
4. WHEN the Portfolio_Analyzer receives a Holding and its Market_Data, THE Portfolio_Analyzer SHALL calculate individual holding gain/loss as a percentage
5. WHEN the Portfolio_Analyzer calculates metrics, THE Portfolio_Analyzer SHALL format all currency values to 2 decimal places
6. WHEN the Portfolio_Analyzer calculates metrics, THE Portfolio_Analyzer SHALL format all percentage values to 2 decimal places

### Requirement 2: Diversification Analysis

**User Story:** As an investor, I want to understand my portfolio's diversification, so that I can assess concentration risk.

#### Acceptance Criteria

1. WHEN the Portfolio_Analyzer receives holdings, THE Portfolio_Analyzer SHALL calculate a Diversification_Score between 0 and 100
2. WHEN a portfolio has a single holding, THE Portfolio_Analyzer SHALL return a Diversification_Score of 0
3. WHEN a portfolio has holdings equally distributed, THE Portfolio_Analyzer SHALL return a higher Diversification_Score
4. WHEN a portfolio has concentrated holdings, THE Portfolio_Analyzer SHALL return a lower Diversification_Score

### Requirement 3: Performance Ranking

**User Story:** As an investor, I want to identify my best and worst performing holdings, so that I can make informed decisions.

#### Acceptance Criteria

1. WHEN the Portfolio_Analyzer receives holdings with Market_Data, THE Portfolio_Analyzer SHALL identify the top 3 performing holdings by percentage gain
2. WHEN the Portfolio_Analyzer receives holdings with Market_Data, THE Portfolio_Analyzer SHALL identify the top 3 underperforming holdings by percentage loss
3. WHEN a portfolio has fewer than 3 holdings, THE Portfolio_Analyzer SHALL return all holdings ranked by performance
4. WHEN holdings have equal performance, THE Portfolio_Analyzer SHALL rank them consistently

### Requirement 4: Risk Assessment

**User Story:** As an investor, I want to understand my portfolio's risk level, so that I can adjust my strategy accordingly.

#### Acceptance Criteria

1. WHEN the Portfolio_Analyzer receives holdings with Market_Data, THE Portfolio_Analyzer SHALL calculate a Risk_Level based on volatility
2. WHEN the average day change percentage is less than 2%, THE Portfolio_Analyzer SHALL assign Risk_Level as "Low"
3. WHEN the average day change percentage is between 2% and 5%, THE Portfolio_Analyzer SHALL assign Risk_Level as "Medium"
4. WHEN the average day change percentage is greater than 5%, THE Portfolio_Analyzer SHALL assign Risk_Level as "High"

### Requirement 5: Report Generation

**User Story:** As an investor, I want to generate portfolio reports, so that I can review my investment performance over time.

#### Acceptance Criteria

1. WHEN a user requests report generation, THE Report_Generator SHALL create a new Report document in the database
2. WHEN the Report_Generator creates a Report, THE Report SHALL include portfolio metrics (gain/loss, diversification, risk)
3. WHEN the Report_Generator creates a Report, THE Report SHALL include top performing holdings
4. WHEN the Report_Generator creates a Report, THE Report SHALL include recommendations from the Recommendation_Engine
5. WHEN the Report_Generator creates a Report, THE Report SHALL include a status (Active/Bullish/Bearish/Neutral/High Risk)
6. WHEN the Report_Generator creates a Report, THE Report SHALL include a timestamp of generation
7. WHEN report generation fails, THE Report_Generator SHALL return a descriptive error message

### Requirement 6: Recommendation Generation

**User Story:** As an investor, I want actionable recommendations based on my portfolio analysis, so that I can improve my investment strategy.

#### Acceptance Criteria

1. WHEN the Diversification_Score is less than 40, THE Recommendation_Engine SHALL generate a recommendation to diversify
2. WHEN any Holding represents more than 40% of portfolio value, THE Recommendation_Engine SHALL generate a rebalancing recommendation with the specific ticker and percentage
3. WHEN total portfolio gain exceeds 15%, THE Recommendation_Engine SHALL generate a recommendation to consider taking profits
4. WHEN total portfolio loss exceeds 10%, THE Recommendation_Engine SHALL generate a recommendation to review underperforming positions
5. WHEN average volatility exceeds 5%, THE Recommendation_Engine SHALL generate a recommendation to monitor positions closely
6. WHEN the Recommendation_Engine generates recommendations, THE Recommendation_Engine SHALL return between 1 and 5 recommendations
7. WHEN the Recommendation_Engine generates recommendations, THE Recommendation_Engine SHALL not include duplicate recommendations

### Requirement 7: Report Status Determination

**User Story:** As an investor, I want my reports to have clear status indicators, so that I can quickly understand my portfolio's condition.

#### Acceptance Criteria

1. WHEN Risk_Level is "High", THE Report_Generator SHALL set report status to "High Risk"
2. WHEN total portfolio gain exceeds 10% and Risk_Level is not "High", THE Report_Generator SHALL set report status to "Bullish"
3. WHEN total portfolio loss exceeds 5% and Risk_Level is not "High", THE Report_Generator SHALL set report status to "Bearish"
4. WHEN portfolio performance is between -5% and +10% and Risk_Level is not "High", THE Report_Generator SHALL set report status to "Neutral"
5. IF none of the above conditions apply, THEN THE Report_Generator SHALL set report status to "Active"

### Requirement 8: Report Retrieval

**User Story:** As an investor, I want to view my historical reports, so that I can track my portfolio's performance over time.

#### Acceptance Criteria

1. WHEN a user requests reports, THE System SHALL return all reports sorted by generation date (newest first)
2. WHEN a user requests a specific report by ID, THE System SHALL return that report's complete data
3. WHEN a requested report does not exist, THE System SHALL return null
4. WHEN no reports exist, THE System SHALL return an empty array

### Requirement 9: Reports Page UI

**User Story:** As an investor, I want a user interface to view and generate reports, so that I can easily access portfolio analysis.

#### Acceptance Criteria

1. WHEN a user navigates to the reports page, THE System SHALL display all existing reports
2. WHEN reports are displayed, THE System SHALL show each report's title, date, status badge, and summary preview
3. WHEN a user clicks "Generate Report", THE System SHALL trigger report generation
4. WHILE report generation is in progress, THE System SHALL display a loading state
5. IF report generation fails, THEN THE System SHALL display a user-friendly error message
6. WHEN no reports exist, THE System SHALL display an empty state with instructions

### Requirement 10: Error Handling

**User Story:** As an investor, I want the system to handle errors gracefully, so that I can continue using the application even when issues occur.

#### Acceptance Criteria

1. IF Market_Data is unavailable for a ticker, THEN THE Portfolio_Analyzer SHALL use the holding's average cost as a fallback
2. IF a portfolio has no holdings, THEN THE Report_Generator SHALL return an error message
3. IF network failures occur during report generation, THEN THE System SHALL display a user-friendly error message
4. WHEN invalid ticker data is encountered, THE Portfolio_Analyzer SHALL skip that holding and continue processing
5. WHEN report generation completes within 10 seconds, THE System SHALL display the report
6. IF report generation exceeds 10 seconds, THEN THE System SHALL display a timeout message
