# InsightInvest

InsightInvest is an AI-powered iOS application that helps users track and manage their investments. The app combines personalized portfolio tracking with daily AI-generated market research, written and audio briefings, and forward-looking investment suggestions.

## Features
- **Portfolio management**: Add, edit, and monitor stock holdings with real-time price updates.
- **Daily AI research**: Automatic morning briefings and tailored investment reports leveraging market data and deep learning models.
- **Audio briefings**: Listen to daily market dynamics and personalized insights hands-free.
- **Actionable alerts**: Notifications for price movements, earnings dates, and AI-generated strategy recommendations.
- **Privacy-first sync**: Secure iCloud sync for portfolios and preferences.

## Roadmap
1. Define data model for portfolios, transactions, and reports.
2. Build SwiftUI onboarding and portfolio screens.
3. Integrate market data provider and AI inference API.
4. Generate daily text and audio briefings in the background.
5. Add alerting, sharing, and accessibility improvements.

## Getting started (planned)
The initial implementation will target iOS 17+ with SwiftUI and Swift Concurrency. The codebase will follow a modular MVVM structure with async data flows and background tasks.

## Documentation
High-level design notes live in the `docs/` directory:
- `docs/architecture.md`: platform, modules, data flows, security, and testing strategy.
- `docs/data-model.md`: entities, relationships, storage, and sync approach.
- `docs/ai-strategy.md`: model inputs, inference workflow, evaluation, and privacy considerations.

If you're exploring the repository for the first time, start with `docs/architecture.md` for a system overview, then review the data model and AI strategy to understand how reports and briefings will be generated.

## Syncing changes to GitHub
This repository currently has no Git remote configured, so commits made locally are not visible on GitHub. To publish updates:

1. Create a repository on GitHub (or use an existing one) and copy its HTTPS or SSH URL.
2. Add the remote: `git remote add origin <your-repo-url>`.
3. Push the current branch: `git push -u origin work` (replace `work` if using a different branch name).

After the remote is added, future pushes can use `git push` to keep GitHub in sync with local changes.
