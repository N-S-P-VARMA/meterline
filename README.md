<<<<<<< HEAD
# Meterline — LLM Cost Optimizer

A free workload cost review for engineering teams using LLM APIs. It compares current token spend with model right-sizing, prompt caching, batch processing, routing and a clearly labelled committed-capacity scenario.

## Screenshots and demo
Add at least three screenshots after running the app:
- `docs/screenshots/01-landing.png`
- `docs/screenshots/02-workload.png`
- `docs/screenshots/03-results.png`

Demo video: **[Add your recorded demo URL]**. Do not submit a placeholder as a real demo.

## Quick start
Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:5173.

## Build and verify
```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Environment variables
See `.env.example`. The app works without secrets for manual workload entry and local cost calculation. Optional plain-English intake requires `LLM_API_KEY`. Lead storage requires Supabase URL and service-role key on the server. Resend is optional.

## Deploy
The frontend is a Vite app. Build with `npm run build` and deploy `dist/` to a static host. API handlers in `/api` are written for Vercel serverless functions; deploy the project to Vercel with the Vercel Node runtime dependencies installed, or adapt handlers to your chosen platform. Set environment variables in the host dashboard. Do not expose service-role keys or LLM keys in `VITE_*` variables.

## Decisions
1. **React + TypeScript + Vite:** fast, typed UI with a small client bundle and testable pure cost logic.
2. **LLM only for extraction:** token arithmetic and model filtering stay deterministic and inspectable.
3. **Manual fallback always available:** AI outage cannot block the core product.
4. **Sequential savings calculation:** downgrade, cache, batch, routing and committed capacity are applied to residual spend to avoid double counting.
5. **Local draft persistence first:** no login or backend dependency for the first useful result; lead capture is a separate opt-in backend flow. Production report persistence and server-side OG rendering remain deployment tasks.

## Deployment URL
**[Add your live deployed URL after deployment.]**

## Known limitations before public launch
- Catalog pricing and model names must be re-verified against provider rate cards on the actual submission date.
- Model quality scores are heuristic placeholders, not benchmark results.
- Cache writes, provider-specific batch rules, regional price bands and peak/off-peak variations need more precise modeling.
- Shareable reports are browser-local in this starter. Server persistence, public-safe projection and dynamic OG image generation must be completed before claiming cross-device sharing.
- The lead endpoint uses an in-memory rate limiter as a sample; production needs a durable shared limiter and atomic daily AI budget ledger.
- Customer interview notes, build log, screenshots, demo, live URL, GitHub repo and green CI checks must be supplied from real execution. Do not fabricate them.
=======
# meterline
>>>>>>> d10ca8dd1a9c1088f23c566c91a09c746d8b7e20
