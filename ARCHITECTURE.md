# Architecture

## System diagram
```mermaid
flowchart TD
  A[Visitor] --> B[React + TypeScript workload UI]
  B --> C[Local draft persistence]
  B --> D[POST /api/intake]
  D --> E[LLM provider - JSON mode]
  E --> F[Zod validation]
  F --> B
  B --> G[Deterministic cost engine]
  G --> H[Results + comparison + levers]
  H --> I[Shareable report route]
  H --> J[Lead capture]
  J --> K[Rate limiter]
  K --> L[Supabase leads table]
  L --> M[Resend transactional email]
```

## Data flow
1. A visitor starts with manual workload lines or enters a short plain-English description.
2. Optional intake sends only that description to a server endpoint. The server enforces a 4,000-character limit, uses a fixed extraction prompt, 12-second timeout and JSON output.
3. Zod validates the response; model IDs are checked against the catalog. Any failure leaves manual entry available.
4. The user reviews and edits all fields. Drafts persist in localStorage.
5. The deterministic engine computes current spend, model substitution, caching, batch, routing and committed-capacity effects in sequence.
6. The report is shown immediately. Saving a lead is optional and occurs after results.
7. Public report data excludes contact details. In this starter, report persistence is browser-local; a production deployment should persist a public-safe projection to Supabase and render server-side metadata/OG cards.

## Stack choice
React + TypeScript + Vite keeps the interface quick and the core engine independently testable. TypeScript captures workload and pricing contracts; Zod validates untrusted LLM output. The cost engine is pure TypeScript. Supabase is used for server-side lead storage, and Resend is optional for delivery. No dashboard template or website builder is used.

## Cost and latency controls
- LLM intake is optional; manual input remains fully functional.
- Input length is capped at 4,000 characters.
- Server timeout is 12 seconds; no retries are performed.
- Temperature is zero and JSON mode is requested.
- The production endpoint must be protected by a durable per-IP rate limiter (e.g. Upstash Redis) and a daily spend ledger. The sample in-memory limiter is a development guard only and resets on serverless cold starts.
- Configure `DAILY_LLM_BUDGET_USD=5`; before calling the provider, production must reserve estimated spend in a shared atomic ledger and fail closed at the cap. This repo intentionally does not pretend an in-memory counter is a reliable global budget.
- Cost calculation never invokes an LLM.

## 10,000 reports/day
Move report persistence to Postgres with indexed public IDs, use a CDN for static assets, queue email delivery, and keep compute stateless. Use Redis for atomic IP limits and daily budget reservations. Cache model catalog snapshots by version. Add asynchronous report generation only for imports or prompt-comparison bonuses. Instrument endpoint latency, provider error rate, intake conversion and report generation success. Keep public report projections separate from lead PII.
