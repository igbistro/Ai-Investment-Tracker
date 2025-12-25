# ZZ// Invest - UI Design Reference

This folder contains design references for the AI Investment Tracker web app.

## Pages Overview

### 1. Dashboard (`dashboard.png`)
The main landing page showing portfolio overview and AI insights.

**Layout:**
- Left sidebar navigation
- Main content area with greeting
- Right sidebar with widgets

**Components:**
- **Header:** Personalized greeting ("Good Morning, Alex"), search bar
- **Summary Cards:** Net Worth, Day's Gain, AI Confidence Score (8.5/10)
- **Portfolio Performance Chart:** Line chart comparing to S&P 500, time toggles (1D, 1W, 1M, YTD)
- **Morning Briefing Widget:** Audio player for daily AI market summary
- **Allocation Widget:** Donut chart showing sector breakdown (Tech 45%, Energy 25%, Other 30%)
- **AI Insights Section:** Alert cards with AI-detected market events
- **Top Movers Widget:** List of best/worst performing holdings

**Navigation (Sidebar):**
- Dashboard (active)
- Portfolio
- Market Analysis
- AI Reports
- Settings
- Sign Out

---

### 2. Portfolio (`portfolio.png`)
Holdings management page.

**Layout:**
- Left sidebar navigation
- Main content area

**Components:**
- **Header:** "My Holdings" title, "+ Add New Asset" button
- **Summary Cards:** Total Value, Day Change, Top Performer
- **Active Assets Table:**
  - Columns: Ticker (with logo), Company, QTY, Avg Cost, Price, Day CHG, Total Value, AI Sentiment
  - AI Sentiment badges: Bullish (green), Neutral (gray), Strong Buy (blue)
  - Pagination controls
  - Filter and export icons

---

### 3. AI Reports (`reports.png`)
AI-generated research reports page.

**Layout:**
- Left sidebar with report history
- Main content area with report details

**Components:**
- **Report History Sidebar:**
  - Search reports input
  - Filter by Date and Risk
  - Report list with status icons and dates
  - Status types: Active, Bullish, Bearish, Neutral, High Risk

- **Report Content:**
  - Audio player for AI Summary
  - Report title and date
  - "AI GENERATED" badge
  - Key Insight section (highlighted quote)
  - Action Recommendations (3 columns):
    - Buy Aggressively (green): stocks with projected gains
    - Hold Position (gray): neutral positions
    - Reduce Exposure (red): positions to trim
  - Portfolio Projection vs S&P 500 chart (1M, 3M, YTD toggles)

---

### 4. Settings (`settings.png`)
User account and preferences management.

**Layout:**
- Top navigation bar
- Left sidebar with settings categories
- Main content area with forms

**Settings Sidebar Categories:**
- Profile (active)
- Security
- AI Preferences
- Notifications
- Billing

**Profile Section Components:**
- **User Header:** Avatar, name, email, "Pro Investor" badge, member since date, "View Public Profile" button
- **Personal Information Form:**
  - Full Name
  - Email Address
  - Phone Number
  - Location (with icon)
  - "Edit Details" link

- **Investment & Reporting Section:**
  - Primary Goal dropdown (e.g., "Aggressive Growth")
  - Report Frequency dropdown (e.g., "Weekly Digest")
  - Data Sources for AI Analysis checkboxes:
    - Stocks & ETFs (checked)
    - Crypto Assets (checked)
    - Real Estate (unchecked)

- **AI Risk Tolerance:** Slider/indicator showing "MODERATE"
- **Save Bar:** "You have unsaved changes" with Discard and Save Changes buttons

---

## Design System Notes

**Color Scheme:** Dark theme
- Background: Dark navy/charcoal
- Cards: Slightly lighter dark
- Accent: Cyan/teal for highlights
- Positive: Green
- Negative: Red
- Neutral: Gray

**Typography:**
- Clean sans-serif font
- Large numbers for key metrics
- Smaller text for labels

**UI Patterns:**
- Card-based layout
- Sidebar navigation
- Status badges with colors
- Audio players for AI summaries
- Interactive charts with time toggles

---

## Data Models (from designs)

### Holdings Display
```
- ticker: string (e.g., "AAPL")
- company: string (e.g., "Apple Inc.")
- quantity: number
- avgCost: number
- currentPrice: number
- dayChange: percentage
- totalValue: number
- aiSentiment: "Bullish" | "Neutral" | "Strong Buy" | "Bearish"
```

### Report Display
```
- title: string
- date: Date
- status: "Active" | "Bullish" | "Bearish" | "Neutral" | "High Risk"
- keyInsight: string
- recommendations: {
    buyAggressively: Array<{ticker, projection}>
    holdPosition: Array<{ticker, status}>
    reduceExposure: Array<{ticker, risk}>
  }
- audioSummaryUrl: string
```

### Dashboard Widgets
```
- netWorth: number
- dayGain: number
- aiConfidenceScore: number (1-10)
- allocation: Array<{sector, percentage}>
- topMovers: Array<{ticker, company, price, change}>
- aiInsights: Array<{title, description, timestamp}>
```

### User Settings
```
- profile: {
    fullName: string
    email: string
    phone: string
    location: string
    avatarUrl: string
    memberSince: Date
    plan: "Pro Investor" | "Basic"
  }
- preferences: {
    primaryGoal: "Aggressive Growth" | "Balanced" | "Conservative" | "Income"
    reportFrequency: "Daily" | "Weekly Digest" | "Monthly"
    dataSources: {
      stocksAndETFs: boolean
      cryptoAssets: boolean
      realEstate: boolean
    }
    aiRiskTolerance: "Conservative" | "Moderate" | "Aggressive"
  }
```
