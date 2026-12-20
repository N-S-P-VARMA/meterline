# Pricing sources

**Snapshot checked:** 2026-12-17. USD per 1M tokens unless noted. Rates are a working snapshot for the app demo, not a contractual quote. Confirm model IDs, tiers, caching eligibility, batch terms, context-length bands, region, and provider account terms before production use.

| Provider / model family in catalog | Input | Output | Cache input | Batch assumption | Official source |
|---|---:|---:|---:|---:|---|
| OpenAI GPT-6.3 Astra | $8.00 | $40.00 | $0.40 | 50% where supported | https://developers.openai.com/api/docs/pricing |
| OpenAI GPT-6.2 Sol | $2.00 | $10.00 | $0.10 | 50% where supported | https://developers.openai.com/api/docs/pricing |
| OpenAI GPT-6 Luna | $0.10 | $0.50 | $0.01 | 50% where supported | https://developers.openai.com/api/docs/pricing |
| Anthropic Claude Opus 5.5 | $4.00 | $20.00 | $0.20 | 50% batch | https://platform.claude.com/docs/en/about-claude/pricing |
| Anthropic Claude Sonnet 5.5 | $2.00 | $10.00 | $0.10 | 50% batch | https://platform.claude.com/docs/en/about-claude/pricing |
| Anthropic Claude Haiku 5.5 | $0.10 | $0.50 | $0.01 | 50% batch | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini 3 Pro / Flash / Flash-Lite | $2.00 / $0.50 / $0.10 | $12.00 / $3.00 / $0.40 | $0.20 / $0.05 / $0.025 | 50% illustrative | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral Large 4 / Small 4 / Ministral 3 3B | $0.70 / $0.15 / $0.10 | $2.10 / $0.60 / $0.10 | $0.07 / $0.015 / $0.01 | 50% illustrative | https://docs.mistral.ai/inference/pricing |
| DeepSeek V4-Pro / V4.1-Flash | $0.66 / $0.15 | $1.98 / $0.60 | $0.022 / $0.003 | Not applied | https://api-docs.deepseek.com/quick_start/pricing/ |
| Groq-hosted Llama 3.3 70B / Llama 4 Scout / Llama 3.1 8B | $0.59 / $0.11 / $0.05 | $0.79 / $0.34 / $0.08 | Not assumed | Not applied | https://groq.com/pricing/ |

## Important interpretation notes
- The OpenAI and Anthropic cache rates are provider-published cache-read rates for the listed models in the captured pricing material. Cache-write costs and minimum cache prefix lengths are not modeled in this MVP; this can overstate cache savings for short-lived prefixes.
- Anthropic batch pricing is documented as a 50% discount on input and output tokens.
- The batch discount for other providers in this demo is an explicit 50% planning assumption where the app shows a generic eligible batch lever; do not interpret it as a verified provider entitlement. Production should model provider-specific batch rules.
- Google rates and Groq-hosted Llama rates in this catalog require a fresh provider-side verification before a live launch. This file preserves source URLs and calls out assumptions rather than representing all terms as universal.
- DeepSeek rates can vary by peak/off-peak windows. This catalog uses the published off-peak rate and does not model peak windows.
- All prices are list-price estimates, exclude taxes, network/hosting, tool calls, image/audio charges, and negotiated discounts.
- Committed capacity is a Meterline scenario assumption: flat 20% off remaining spend, not a provider-published price.
