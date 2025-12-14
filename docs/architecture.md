# Architecture Overview

## App goals
InsightInvest delivers personalized investment analysis, daily briefings, and actionable alerts. The app prioritizes fast onboarding, clear insights, and dependable background delivery of reports and audio briefings.

## Platform and stack
- **Platform**: iOS 17+.
- **UI**: SwiftUI with composable views and accessibility-first layouts.
- **Architecture**: MVVM with feature-oriented modules (e.g., Portfolio, Reports, Settings).
- **Async**: Swift Concurrency (`async/await`) for data fetching and background tasks.
- **Persistence**: iCloud/CloudKit sync for user portfolios, local caching via Core Data or SQLite.
- **Networking**: URLSession with request/response models and caching policies.

## Core modules
1. **Onboarding**: account setup, risk preferences, and data import (CSV/Apple Stocks).
2. **Portfolio**: holdings list, performance charts, transactions, and alerts.
3. **Research AI**: orchestrates daily report generation, including text and audio outputs.
4. **Reports**: daily morning briefings, weekly summaries, and strategy notes; supports share/export.
5. **Notifications**: user-configurable alerts for price moves, earnings, and AI signals.
6. **Settings**: data providers, AI permissions, audio preferences, accessibility, and privacy controls.

## Data flows
- **Market data ingestion**: Scheduled background tasks fetch market prices and news, persisted locally and synced via CloudKit.
- **AI inference**: Backend or on-device model generates text and audio briefings from latest portfolio context.
- **Alerting**: Local notifications scheduled from price thresholds and AI-detected events.

## Background tasks
- **Morning briefing**: fetches data before market open, generates text and audio, and schedules a notification.
- **Intraday updates**: throttled price refreshes for watchlist and holdings.
- **Weekly review**: aggregates performance and risk metrics for summary reports.

## Security and privacy
- Encrypt sensitive data at rest and in transit; use Keychain for tokens.
- Allow users to opt into data sharing; provide transparent model inputs/outputs.
- Minimum logging; avoid storing raw personal identifiers in analytics events.

## Testing and observability
- Unit tests for view models, network layers, and data mappers.
- UI snapshot tests for critical flows (onboarding, portfolio list, report detail).
- Background task harness to validate morning briefing generation timelines.
- Metrics: task success rates, notification delivery, and API latency/error rates.
