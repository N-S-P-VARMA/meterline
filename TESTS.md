# Automated tests

Run with `npm test`.

| File | Test | Coverage |
|---|---|---|
| src/test-engine.test.ts | calculates token cost per million | Cost engine |
| src/test-engine.test.ts | quality floor is respected | Model downgrade |
| src/test-engine.test.ts | optimized cost non-negative | Cost engine |
| src/test-engine.test.ts | max three options | Results comparison |
| src/test-engine.test.ts | no cache/batch savings when disabled | Levers |
| src/test-engine.test.ts | later levers apply to residual cost | No double-counting |
| src/test-engine.test.ts | aggregate line totals | Report math |
| src/test-engine.test.ts | accepts valid intake | LLM output validation |
| src/test-engine.test.ts | rejects unknown model | LLM output validation |
| src/test-engine.test.ts | rejects invalid ratios | LLM output validation |

The CI workflow runs lint, type-check, tests and production build on push and pull requests to main.
