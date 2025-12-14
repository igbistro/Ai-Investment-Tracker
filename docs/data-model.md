# Data Model

## Entities
- **UserProfile**: id, name, risk tolerance, notification preferences, audio preferences.
- **Portfolio**: id, owner id, name, currency, created/updated timestamps.
- **Holding**: id, portfolio id, symbol, exchange, quantity, cost basis, acquisition date, tags.
- **Transaction**: id, holding id, type (buy/sell/dividend/etc.), quantity, price, fees, executedAt.
- **PriceQuote**: symbol, exchange, price, change, changePercent, timestamp, source.
- **NewsItem**: id, symbol(s), title, summary, url, publishedAt, sentiment, source.
- **AIReport**: id, portfolio id, period (daily/weekly), generatedAt, summary text, key actions, risks, opportunity list.
- **AudioBriefing**: id, report id, audioURL/local path, duration, transcript, generatedAt.
- **AlertRule**: id, scope (symbol/portfolio), type (price threshold, earnings, AI signal), parameters, enabled, createdAt.
- **NotificationLog**: id, alert id, deliveredAt, status, metadata.

## Relationships
- A **UserProfile** owns one or more **Portfolio** items.
- Each **Portfolio** has multiple **Holdings** and **AIReports**.
- **Holdings** connect to **Transactions**, **PriceQuote**, and **NewsItem** entries.
- **AIReport** may generate an **AudioBriefing**.
- **AlertRule** can target a **Portfolio** or specific **Holding** and produces **NotificationLog** records.

## Storage and sync
- **CloudKit** containers for user-specific data (profiles, portfolios, holdings, reports, audio references).
- **Local cache** for quotes/news to speed up UI and provide offline support.
- **Background sync** aligns CloudKit with local cache and refreshes market data on schedule.

## API models (planned)
- Market data provider responses normalized into `PriceQuote` and `NewsItem`.
- AI backend endpoints for `/report/daily` and `/report/weekly`, returning text plus optional audio URL.
- Upload endpoint for anonymous portfolio context (symbols/weights only) with privacy filters.
