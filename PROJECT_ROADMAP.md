# AI Investment Tracker - Project Roadmap

## Project Overview
An iOS app that tracks user stock investments and delivers daily AI-powered research reports with proactive notifications.

## Tech Stack

### Frontend (Web)
- Next.js 14+ (App Router)
- React + TypeScript
- Tailwind CSS for styling

### Backend + Database
- Convex (serverless functions + reactive database)
- Convex scheduled functions for cron jobs

### AI
- OpenAI/Claude API for AI analysis

### Hosting
- Vercel (frontend)
- Convex Cloud (backend + database)

### Future Mobile
- React Native or PWA for iOS/Android (after web app is complete)

---

## Phase 1: Foundation (Week 1-2)

### Web App (Next.js + Convex)
- [ ] Initialize Next.js project with TypeScript
- [ ] Set up Convex and connect to project
- [ ] Create basic layout with navigation:
  - Portfolio page (main)
  - Reports page
  - Settings page
- [ ] Set up Tailwind CSS styling
- [ ] Create Convex schema for database tables
- [ ] Deploy to Vercel + Convex Cloud

**Deliverable:** Web app that runs with Convex backend connected

---

## Phase 2: User & Portfolio Management (Week 3-4)

### Convex Schema
```typescript
// users table
users: {
  email: string
  createdAt: number
  pushToken?: string
}

// portfolios table
portfolios: {
  userId: Id<"users">
  name: string
  createdAt: number
}

// holdings table
holdings: {
  portfolioId: Id<"portfolios">
  ticker: string
  shares: number
  purchasePrice?: number
  purchaseDate?: number
  createdAt: number
}
```

### Convex Functions
```
mutations: createUser, createPortfolio, addHolding, updateHolding, deleteHolding
queries: getUser, getPortfolios, getHoldings
```

### Web App
- [ ] Create user authentication flow (Convex Auth or Clerk)
- [ ] Build portfolio list view
- [ ] Create "Add Stock" form
- [ ] Display holdings list with ticker and shares
- [ ] Implement edit/delete holdings

**Deliverable:** Users can create account, add stocks to portfolio, view their holdings

---

## Phase 3: Market Data Integration (Week 5)

### Convex Functions
- [ ] Create action to fetch from market data API (Polygon.io or Alpha Vantage)
- [ ] Functions:
  ```
  actions: fetchStockQuote, fetchStockChart
  queries: getPortfolioValue
  ```
- [ ] Cache market data in Convex to reduce API calls
- [ ] Calculate portfolio total value and daily change

### Web App
- [ ] Display real-time stock prices in holdings list
- [ ] Show portfolio total value
- [ ] Add daily gain/loss with percentage
- [ ] Create stock detail page with basic chart
- [ ] Real-time updates via Convex subscriptions

**Deliverable:** Live portfolio values with real-time market data

---

## Phase 4: AI Research Engine (Week 6-7)

### Convex Functions
- [ ] Create action to call OpenAI/Claude API
- [ ] Create AI prompt templates for stock analysis
- [ ] Build research action that:
  - Fetches news for each ticker
  - Analyzes sentiment
  - Generates summary report
  - Stores in database
- [ ] Add reports table to schema:
  ```typescript
  reports: {
    portfolioId: Id<"portfolios">
    generatedAt: number
    summary: string
    insights: object
    sentimentScore: number
  }
  ```
- [ ] Functions:
  ```
  actions: generateReport
  queries: getReports, getReport
  ```

### Web App
- [ ] Create daily report page
- [ ] Display AI-generated insights
- [ ] Show report history
- [ ] Add sentiment indicators (positive/negative/neutral)

**Deliverable:** AI generates research reports on demand

---

## Phase 5: Scheduled Jobs & Notifications (Week 8)

### Convex Functions
- [ ] Set up Convex scheduled functions (crons)
- [ ] Configure daily job (e.g., 7 AM)
- [ ] Generate reports for all active portfolios
- [ ] Integrate web push notifications or email notifications
- [ ] Functions:
  ```
  crons: dailyReportGeneration
  mutations: savePushToken
  actions: sendNotification
  ```

### Web App
- [ ] Request notification permissions (browser push)
- [ ] Handle notification registration
- [ ] Handle notification clicks (navigate to report)
- [ ] Add notification settings page

**Deliverable:** Daily automated reports with notifications

---

## Phase 6: Enhanced Features (Week 9-10)

### Convex Functions
- [ ] Add news aggregation for each stock
- [ ] Implement competitor tracking
- [ ] Add earnings calendar integration
- [ ] Create risk analysis (portfolio concentration)
- [ ] Add macro market context to reports

### Web App
- [ ] Add news feed for each stock
- [ ] Create portfolio analytics page (diversification chart)
- [ ] Add earnings calendar view
- [ ] Implement stock search for adding stocks
- [ ] Add stock watchlist (track without owning)

**Deliverable:** Rich feature set with comprehensive analysis

---

## Phase 7: Polish & Optimization (Week 11-12)

### Convex
- [ ] Optimize queries with indexes
- [ ] Add rate limiting to actions
- [ ] Implement caching strategy
- [ ] Add error logging and monitoring

### Web App
- [ ] Implement dark mode
- [ ] Optimize performance and loading states
- [ ] Add onboarding flow
- [ ] Polish animations and transitions
- [ ] Handle offline mode gracefully
- [ ] Make responsive for mobile browsers
- [ ] Add PWA support (installable web app)

**Deliverable:** Production-ready web app

---

## Phase 8: Testing & Launch (Week 13-14)

### Testing
- [ ] End-to-end testing
- [ ] Security review
- [ ] Performance testing

### Launch
- [ ] Set up production environment on Vercel
- [ ] Configure custom domain
- [ ] Set up monitoring and analytics
- [ ] Launch for personal use

**Deliverable:** Live web app for personal use

---

## Phase 9: Mobile Apps (Future)

### Options
- [ ] React Native app sharing Convex backend
- [ ] PWA improvements for mobile experience
- [ ] Native iOS/Android apps if needed

**Deliverable:** Mobile access to investment tracker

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

- [ ] Convex account (free tier to start)
- [ ] Vercel account (free tier for hosting)
- [ ] OpenAI or Claude API key
- [ ] Polygon.io or Alpha Vantage API key (market data)

---

## Estimated Costs (Monthly)

- Convex: Free tier (start) → $25/month (pro)
- Vercel: Free tier (personal use)
- OpenAI API: ~$10-50/month (depends on usage)
- Market Data API: Free tier (start) → $50-200/month
- **Total: $0-50/month initially, $100-300/month at scale**

---

## Next Steps

1. **Right now:** Initialize Next.js + Convex project
2. **Then:** Build Phase 1 foundation (layout, navigation, Convex schema)
3. **After that:** Follow roadmap phases sequentially
4. **Later:** Add mobile apps once web app is complete

Ready to start building!
