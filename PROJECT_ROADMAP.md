# AI Investment Tracker - Project Roadmap

## Project Overview
An iOS app that tracks user stock investments and delivers daily AI-powered research reports with proactive notifications.

## Tech Stack

### Frontend (iOS)
- SwiftUI + Swift
- Combine for reactive data
- URLSession for API calls

### Backend
- Node.js + Express + TypeScript
- Node-cron for scheduled jobs
- OpenAI/Claude API for AI analysis

### Database
- PostgreSQL (via Supabase)

### Hosting
- Railway or Render (backend)
- Supabase (database)

---

## Phase 1: Foundation (Week 1-2)

### iOS App (Xcode)
- [ ] Create basic Xcode project with SwiftUI
- [ ] Set up navigation structure (TabView)
- [ ] Create placeholder screens:
  - Portfolio screen (main)
  - Reports screen
  - Settings screen
- [ ] Basic app icon and launch screen

### Backend (Kiro)
- [ ] Initialize Node.js + TypeScript project
- [ ] Set up Express server with basic routes
- [ ] Configure PostgreSQL connection
- [ ] Create database schema
- [ ] Deploy to Railway/Render

**Deliverable:** Empty app that runs + backend API that responds to health checks

---

## Phase 2: User & Portfolio Management (Week 3-4)

### Database Schema
```sql
Users
- id (uuid)
- email (string)
- created_at (timestamp)
- push_token (string, nullable)

Portfolios
- id (uuid)
- user_id (uuid, foreign key)
- name (string)
- created_at (timestamp)

Holdings
- id (uuid)
- portfolio_id (uuid, foreign key)
- ticker (string)
- shares (decimal)
- purchase_price (decimal, nullable)
- purchase_date (date, nullable)
- created_at (timestamp)
```

### Backend API Endpoints
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/portfolios
POST   /api/portfolios
GET    /api/portfolios/:id/holdings
POST   /api/portfolios/:id/holdings
PUT    /api/holdings/:id
DELETE /api/holdings/:id
```

### iOS App
- [ ] Create user authentication flow (sign up/login screens)
- [ ] Build portfolio list view
- [ ] Create "Add Stock" form
- [ ] Display holdings list with ticker and shares
- [ ] Implement edit/delete holdings
- [ ] Set up API service layer for network calls

**Deliverable:** Users can create account, add stocks to portfolio, view their holdings

---

## Phase 3: Market Data Integration (Week 5)

### Backend
- [ ] Integrate market data API (Polygon.io or Alpha Vantage)
- [ ] Create endpoints:
  ```
  GET /api/stocks/:ticker/quote
  GET /api/stocks/:ticker/chart?range=1d|1w|1m|1y
  GET /api/portfolios/:id/value
  ```
- [ ] Cache market data to reduce API calls
- [ ] Calculate portfolio total value and daily change

### iOS App
- [ ] Display real-time stock prices in holdings list
- [ ] Show portfolio total value
- [ ] Add daily gain/loss with percentage
- [ ] Create stock detail screen with basic chart
- [ ] Add pull-to-refresh for price updates

**Deliverable:** Live portfolio values with real-time market data

---

## Phase 4: AI Research Engine (Week 6-7)

### Backend
- [ ] Integrate OpenAI/Claude API
- [ ] Create AI prompt templates for stock analysis
- [ ] Build research job that:
  - Fetches news for each ticker
  - Analyzes sentiment
  - Generates summary report
  - Stores in database
- [ ] Create database table:
  ```sql
  Reports
  - id (uuid)
  - portfolio_id (uuid)
  - generated_at (timestamp)
  - summary (text)
  - insights (jsonb)
  - sentiment_score (decimal)
  ```
- [ ] API endpoints:
  ```
  GET /api/portfolios/:id/reports
  GET /api/reports/:id
  POST /api/reports/generate (manual trigger for testing)
  ```

### iOS App
- [ ] Create daily report screen
- [ ] Display AI-generated insights
- [ ] Show report history
- [ ] Add sentiment indicators (positive/negative/neutral)

**Deliverable:** AI generates research reports on demand

---

## Phase 5: Scheduled Jobs & Push Notifications (Week 8)

### Backend
- [ ] Set up node-cron for daily scheduled jobs
- [ ] Configure job to run daily (e.g., 7 AM user timezone)
- [ ] Generate reports for all active portfolios
- [ ] Integrate APNs (Apple Push Notification service)
- [ ] Send push notifications with report summary
- [ ] API endpoints:
  ```
  POST /api/users/push-token (save device token)
  POST /api/notifications/test (test notification)
  ```

### iOS App
- [ ] Request push notification permissions
- [ ] Handle push notification registration
- [ ] Send device token to backend
- [ ] Handle notification taps (deep link to report)
- [ ] Add notification settings in app

**Deliverable:** Daily automated reports with push notifications

---

## Phase 6: Enhanced Features (Week 9-10)

### Backend
- [ ] Add news aggregation for each stock
- [ ] Implement competitor tracking
- [ ] Add earnings calendar integration
- [ ] Create risk analysis (portfolio concentration)
- [ ] Add macro market context to reports

### iOS App
- [ ] Add news feed for each stock
- [ ] Create portfolio analytics screen (diversification chart)
- [ ] Add earnings calendar view
- [ ] Implement search for adding stocks
- [ ] Add stock watchlist (track without owning)

**Deliverable:** Rich feature set with comprehensive analysis

---

## Phase 7: Polish & Optimization (Week 11-12)

### Backend
- [ ] Optimize database queries
- [ ] Add rate limiting
- [ ] Implement caching strategy
- [ ] Add error logging and monitoring
- [ ] Write API documentation

### iOS App
- [ ] Add home screen widgets
- [ ] Implement dark mode
- [ ] Add haptic feedback
- [ ] Optimize performance and loading states
- [ ] Add onboarding flow
- [ ] Polish animations and transitions
- [ ] Handle offline mode gracefully

**Deliverable:** Production-ready app

---

## Phase 8: Testing & Launch Prep (Week 13-14)

### Backend
- [ ] Load testing
- [ ] Security audit
- [ ] Set up production environment
- [ ] Configure backup strategy

### iOS App
- [ ] TestFlight beta testing
- [ ] Fix bugs from beta feedback
- [ ] Create App Store screenshots
- [ ] Write App Store description
- [ ] Prepare privacy policy
- [ ] Submit for App Store review

**Deliverable:** App live on App Store

---

## Future Enhancements (Post-Launch)

### Premium Features
- [ ] Real-time alerts for unusual price movements
- [ ] Advanced charting and technical indicators
- [ ] Portfolio comparison and benchmarking
- [ ] Tax loss harvesting suggestions
- [ ] Dividend tracking and projections

### Platform Expansion
- [ ] Apple Watch app
- [ ] iPad optimization
- [ ] Siri shortcuts integration
- [ ] Live Activities for market hours

### AI Enhancements
- [ ] Personalized investment recommendations
- [ ] Risk tolerance assessment
- [ ] Portfolio rebalancing suggestions
- [ ] Custom alert triggers based on AI analysis

---

## Key Milestones

| Milestone | Target | Description |
|-----------|--------|-------------|
| MVP Backend | Week 2 | API responds, database connected |
| Portfolio Management | Week 4 | Users can add/manage stocks |
| Live Data | Week 5 | Real-time prices displayed |
| AI Reports | Week 7 | AI generates insights |
| Push Notifications | Week 8 | Daily automated reports |
| Feature Complete | Week 10 | All core features working |
| Beta Launch | Week 12 | TestFlight available |
| App Store Launch | Week 14 | Public release |

---

## Development Priorities

### Must Have (MVP)
1. User authentication
2. Add/remove stocks
3. View portfolio value
4. AI-generated daily reports
5. Push notifications

### Should Have
1. Stock price charts
2. News integration
3. Report history
4. Portfolio analytics

### Nice to Have
1. Widgets
2. Watch app
3. Advanced AI features
4. Social features

---

## API Keys & Services Needed

- [ ] Supabase account (database)
- [ ] Railway/Render account (hosting)
- [ ] OpenAI or Claude API key
- [ ] Polygon.io or Alpha Vantage API key (market data)
- [ ] Apple Developer account ($99/year for App Store)
- [ ] APNs certificate/key for push notifications

---

## Estimated Costs (Monthly)

- Supabase: Free tier (start) → $25/month (growth)
- Railway/Render: Free tier (start) → $5-20/month
- OpenAI API: ~$10-50/month (depends on usage)
- Market Data API: Free tier (start) → $50-200/month
- Apple Developer: $99/year
- **Total: $0-100/month initially, $100-300/month at scale**

---

## Next Steps

1. **Right now:** Create basic iOS project in Xcode
2. **In Kiro:** Set up backend project structure
3. **Then:** Build Phase 1 foundation
4. **After that:** Follow roadmap phases sequentially

Ready to start building!
