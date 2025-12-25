# Requirements Document

## Introduction

Phase 1 Foundation for ZZ// Invest - an AI-powered investment tracker web app. This phase establishes the project structure, Convex backend connection, and basic navigation layout with placeholder pages matching the design mockups.

## Glossary

- **App**: The ZZ// Invest Next.js web application
- **Convex**: The serverless backend and database platform
- **Sidebar**: The left navigation component present on all pages
- **Page**: A distinct view in the application (Dashboard, Portfolio, AI Reports, Settings)

## Requirements

### Requirement 1: Project Initialization

**User Story:** As a developer, I want a properly configured Next.js + Convex project, so that I can build features on a solid foundation.

#### Acceptance Criteria

1. THE App SHALL be initialized as a Next.js 14+ project with TypeScript and App Router
2. THE App SHALL have Convex installed and configured with a development deployment
3. THE App SHALL use Tailwind CSS for styling
4. THE App SHALL have a clean project structure with organized folders for components, convex functions, and pages

### Requirement 2: Application Layout

**User Story:** As a user, I want a consistent layout across all pages, so that I can navigate the app easily.

#### Acceptance Criteria

1. THE App SHALL display a left Sidebar navigation on all pages
2. THE Sidebar SHALL contain navigation links to: Dashboard, Portfolio, AI Reports, Settings
3. THE Sidebar SHALL display the app logo "ZZ// Invest" at the top
4. THE Sidebar SHALL highlight the currently active page
5. THE Sidebar SHALL include a "Sign Out" button at the bottom
6. WHEN a user clicks a navigation link, THE App SHALL navigate to the corresponding page

### Requirement 3: Placeholder Pages

**User Story:** As a user, I want to see all main pages of the app, so that I can understand the app structure.

#### Acceptance Criteria

1. THE App SHALL have a Dashboard page at the root route (/)
2. THE App SHALL have a Portfolio page at /portfolio
3. THE App SHALL have an AI Reports page at /reports
4. THE App SHALL have a Settings page at /settings
5. WHEN a page loads, THE App SHALL display the page title and a placeholder message

### Requirement 4: Convex Schema Foundation

**User Story:** As a developer, I want the database schema defined, so that I can build features that persist data.

#### Acceptance Criteria

1. THE Convex schema SHALL define a users table with fields: email, name, createdAt
2. THE Convex schema SHALL define a portfolios table with fields: userId, name, createdAt
3. THE Convex schema SHALL define a holdings table with fields: portfolioId, ticker, companyName, shares, avgCost, createdAt
4. THE Convex schema SHALL define a reports table with fields: portfolioId, title, summary, generatedAt, status

### Requirement 5: Dark Theme Styling

**User Story:** As a user, I want the app to have a dark theme, so that it matches the design mockups.

#### Acceptance Criteria

1. THE App SHALL use a dark color scheme as the default theme
2. THE App background SHALL be a dark navy/charcoal color
3. THE Sidebar SHALL have a slightly different dark shade for visual separation
4. THE App SHALL use cyan/teal as the primary accent color for highlights and active states
