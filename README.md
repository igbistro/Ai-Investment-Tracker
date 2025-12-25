# 📊 AI Investment Tracker

An intelligent portfolio tracking application that provides AI-powered investment insights and automated portfolio analysis.

## 🚀 Features

### ✅ Completed
- **Portfolio Management** - Add, edit, and delete stock holdings
- **Real-time Market Data** - Live stock prices via Finnhub API
- **CSV Import** - Bulk import holdings from CSV files
- **AI-Powered Reports** - Automated portfolio analysis with:
  - Performance metrics (gain/loss, diversification, risk level)
  - Top/bottom performers identification
  - Actionable investment recommendations
  - Portfolio status indicators (Bullish/Bearish/Neutral/High Risk)
- **Property-Based Testing** - Comprehensive test coverage with fast-check

### 🎯 Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Convex (serverless functions + reactive database)
- **AI**: Portfolio analysis engine with smart recommendations
- **Market Data**: Finnhub API
- **Testing**: Vitest + fast-check for property-based testing

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/igbistro/Ai-Investment-Tracker.git
   cd Ai-Investment-Tracker
   ```

2. **Install dependencies**
   ```bash
   cd zz-invest
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the `zz-invest` directory:
   ```env
   CONVEX_DEPLOYMENT=<your-convex-deployment>
   NEXT_PUBLIC_CONVEX_URL=<your-convex-url>
   FINNHUB_API_KEY=<your-finnhub-api-key>
   ```

4. **Set up Convex**
   ```bash
   npx convex dev
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 API Keys Required

- **Convex**: Sign up at [convex.dev](https://convex.dev)
- **Finnhub**: Get a free API key at [finnhub.io](https://finnhub.io)

## 📖 Usage

### Adding Holdings
1. Navigate to the Portfolio page
2. Click "Add New Asset"
3. Enter ticker symbol, shares, and average cost
4. Save to add to your portfolio

### Importing from CSV
1. Click "Import CSV" on the Portfolio page
2. Upload a CSV file with columns: `ticker`, `companyName`, `shares`, `avgCost`
3. Review and confirm the import

### Generating Reports
1. Navigate to the Reports page
2. Click "Generate Report"
3. View AI-powered insights including:
   - Portfolio performance metrics
   - Diversification score
   - Risk assessment
   - Top/bottom performers
   - Personalized recommendations

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## 📁 Project Structure

```
zz-invest/
├── app/                    # Next.js app router pages
│   ├── portfolio/         # Portfolio management page
│   ├── reports/           # AI reports page
│   └── settings/          # Settings page
├── components/            # React components
│   ├── layout/           # Layout components
│   ├── portfolio/        # Portfolio-specific components
│   └── reports/          # Report-specific components
├── convex/               # Convex backend
│   ├── analysis.ts       # Portfolio analysis functions
│   ├── reports.ts        # Report generation
│   ├── holdings.ts       # Holdings CRUD operations
│   ├── marketData.ts     # Market data fetching
│   └── schema.ts         # Database schema
└── public/               # Static assets
```

## 🎨 Features in Detail

### Portfolio Analysis Engine
- **Diversification Scoring**: Uses Herfindahl-Hirschman Index (HHI)
- **Risk Assessment**: Based on volatility thresholds
- **Performance Ranking**: Identifies top 3 gainers and losers
- **Smart Recommendations**: 5 rule-based recommendation engine

### Report Generation
Reports include:
- Total portfolio value and gain/loss
- Diversification score (0-100)
- Risk level (Low/Medium/High)
- Top 3 performing holdings
- Bottom 3 underperforming holdings
- 1-5 actionable recommendations

## 🛣️ Roadmap

See [PROJECT_ROADMAP.md](PROJECT_ROADMAP.md) for the complete development roadmap.

### Next Steps
- [ ] Scheduled daily reports (Convex cron jobs)
- [ ] Email/push notifications
- [ ] PDF export for reports
- [ ] Historical report comparison
- [ ] Portfolio analytics charts
- [ ] Dark mode

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

Built with ❤️ using Next.js, Convex, and AI
