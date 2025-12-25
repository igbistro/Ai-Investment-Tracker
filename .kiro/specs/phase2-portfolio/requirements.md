# Requirements Document

## Introduction

Phase 2 Portfolio Management for ZZ// Invest. This phase enables users to add, view, edit, and delete stock holdings in their portfolio. The Portfolio page will display holdings in a table matching the design mockups.

## Glossary

- **Holding**: A stock position with ticker, company name, shares, and average cost
- **Portfolio_Page**: The page displaying all user holdings
- **Holdings_Table**: The table component showing all holdings with their details
- **Add_Form**: The form/modal for adding new holdings

## Requirements

### Requirement 1: View Holdings

**User Story:** As a user, I want to see all my stock holdings in a table, so that I can track my investments.

#### Acceptance Criteria

1. THE Portfolio_Page SHALL display a Holdings_Table with all user holdings
2. THE Holdings_Table SHALL show columns: Ticker, Company, QTY, Avg Cost, Total Value
3. WHEN the Holdings_Table is empty, THE Portfolio_Page SHALL display a message prompting the user to add their first holding
4. THE Holdings_Table SHALL calculate Total Value as shares multiplied by average cost

### Requirement 2: Add Holdings

**User Story:** As a user, I want to add new stock holdings, so that I can track my investments.

#### Acceptance Criteria

1. THE Portfolio_Page SHALL have an "Add New Asset" button
2. WHEN a user clicks "Add New Asset", THE Add_Form SHALL appear
3. THE Add_Form SHALL require: ticker symbol, company name, number of shares, average cost
4. WHEN a user submits valid holding data, THE system SHALL save it to the database
5. WHEN a holding is added, THE Holdings_Table SHALL update to show the new holding
6. IF a user submits invalid data, THEN THE Add_Form SHALL display an error message

### Requirement 3: Delete Holdings

**User Story:** As a user, I want to delete holdings I no longer own, so that my portfolio stays accurate.

#### Acceptance Criteria

1. THE Holdings_Table SHALL have a delete action for each holding
2. WHEN a user clicks delete, THE system SHALL ask for confirmation
3. WHEN confirmed, THE system SHALL remove the holding from the database
4. WHEN a holding is deleted, THE Holdings_Table SHALL update immediately

### Requirement 4: Portfolio Summary

**User Story:** As a user, I want to see my total portfolio value, so that I can understand my overall investment.

#### Acceptance Criteria

1. THE Portfolio_Page SHALL display a Total Value summary card
2. THE Total Value SHALL be the sum of all holdings' total values
3. WHEN holdings change, THE Total Value SHALL update automatically
