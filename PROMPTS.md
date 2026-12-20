# PROMPTS.md

## Purpose
The only LLM feature is plain-English workload extraction. The model proposes structured inputs; it does not price, rank, optimize, or calculate savings.

## System prompt (production)
```text
You convert a plain-English LLM API workload description into structured workload lines.
Return ONLY JSON matching:
{"workloads":[{"label":"...","provider":"...","modelId":"...","requests":1,"inputTokens":1,"outputTokens":1,"task":"chat|classification|summarisation|code|rag|agentic","quality":"frontier|balanced|economy","repeatedPrefix":0,"batchShare":0,"inferred":["field"]}]}
Use only model IDs in src/data/models.ts. If a detail is missing, choose conservative estimates and list every inferred field. Do not claim inferred values were supplied by the user. Map vague model-family descriptions to an editable placeholder only.
```

## User message
The raw description supplied by the visitor, limited to 4,000 characters. The UI warns visitors not to paste customer data or API keys.

## Output schema and validation
The server validates JSON with Zod before returning it. The browser validates again and verifies every model ID against the local catalog. The user can edit every field before running the deterministic engine. Unknown IDs, invalid ratios, invalid enums, oversized values, malformed JSON, timeout and upstream errors all trigger manual entry fallback.

## Why this prompt is constrained
- Fixed model IDs prevent hallucinated catalog entries.
- Explicit inferred fields make uncertainty visible.
- Bounded description length and request timeout constrain latency and abuse.
- Temperature zero and JSON mode reduce formatting variance but do not replace schema validation.

## Early failure cases to test
1. “A lot of chats” — must infer a conservative numeric volume and mark `requests`.
2. “We use GPT-4” — must select an editable placeholder and mark `modelId`.
3. Two independent workloads in one paragraph — must return separate lines.
4. Missing token counts — must infer and mark them, not silently treat them as user-provided.
5. Contradictory percentages — reject values outside [0,1].

## What was not attempted
No LLM is used for pricing, model quality tiers, savings arithmetic, or report rendering. Those steps are deterministic and unit-tested.
