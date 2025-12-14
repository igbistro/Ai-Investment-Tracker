# AI Strategy

## Objectives
- Provide timely, personalized investment insights without overwhelming the user.
- Balance on-device privacy with server-side computation for heavy workloads.
- Generate both text and audio outputs for accessibility and convenience.

## Model approach
- **Signals**: combine technical indicators, earnings calendar, sentiment analysis from news, and portfolio diversification metrics.
- **Recommendation generation**: template-guided large language model (LLM) producing structured outputs (summary, key actions, risks, watchlist).
- **Audio**: text-to-speech pipeline using neural voices; cache audio locally for offline playback.

## Inference workflow
1. Collect latest holdings, price quotes, and news snippets for the user.
2. Derive features (performance vs. benchmarks, volatility, concentration, risk tolerance).
3. Call LLM with structured prompt to generate the daily report.
4. Produce audio version from the report, store URL/path, and schedule notification.
5. Log outcomes and capture feedback to improve prompts/models.

## Evaluation
- Track recommendation acceptance (e.g., bookmarked, shared) and subsequent performance.
- Human-in-the-loop review for prompt updates and safety filters.
- Safety guardrails for hallucination reduction, fact-checking against market data, and tone control.

## Privacy considerations
- Anonymize portfolio context before sending to the backend.
- Avoid storing personally identifiable information; use short-lived tokens for API calls.
- Provide clear opt-in/opt-out for data usage and model improvement.
