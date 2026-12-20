# Model quality tiers

The numeric quality score is a transparent heuristic used only to filter candidate models against the user's selected requirement. It is not a benchmark score, not a claim of equivalence, and not an objective cross-provider ranking. Before production routing, replace these values with task-specific evaluation results on a representative dataset.

## Thresholds
- **Frontier:** score >= 95. The user explicitly requires frontier-class performance.
- **Balanced:** score >= 82. The user accepts a lower-cost model if it is credible for the task.
- **Economy:** score >= 0. The engine may surface smaller models; human evaluation is essential.

## Catalog judgments
| Provider | Flagship | Mid-tier | Small / economy | Judgment |
|---|---|---|---|---|
| OpenAI | GPT-6.3 Astra (98) | GPT-6.2 Sol (91) | GPT-6 Luna (78) | Broad task support is assumed; smallest profile limited to routine tasks. |
| Anthropic | Claude Opus 5.5 (98) | Claude Sonnet 5.5 (92) | Claude Haiku 5.5 (79) | Task fit follows provider positioning; verify model availability and pricing. |
| Google | Gemini 3 Pro (96) | Gemini 3 Flash (89) | Gemini 3 Flash-Lite (77) | Broad task coverage assumed; validate long-context and reasoning tasks. |
| Mistral | Mistral Large 4 (91) | Mistral Small 4 (84) | Ministral 3 3B (73) | Open-weight/small models need task-specific evaluation. |
| DeepSeek | V4-Pro (93) | V4.1-Flash (84) | V4.1-Flash economy profile (79) | Same model with an economy profile is a product simplification, not a separate provider model. |
| Groq-hosted Llama | Llama 3.3 70B (88) | Llama 4 Scout (82) | Llama 3.1 8B (70) | Hosting speed/price does not imply quality; use evaluation data before production routing. |

## Sources and benchmark framework
- OpenAI model and evaluation documentation: https://platform.openai.com/docs/models and https://openai.com/index/
- Anthropic model overview and evaluations: https://docs.anthropic.com/en/docs/about-claude/models/overview
- Google model documentation: https://ai.google.dev/gemini-api/docs/models
- Mistral model documentation: https://docs.mistral.ai/getting-started/models/
- DeepSeek model documentation: https://api-docs.deepseek.com/
- Groq model catalog: https://console.groq.com/docs/models
- Cross-model benchmark context: https://artificialanalysis.ai/ and https://lmarena.ai/

No numeric placement should be treated as independently verified by those links. The next research iteration should record dated benchmark scores for coding, extraction, summarization, RAG faithfulness and multi-step tool use, and publish the exact evaluation set and prompt. Provider documentation establishes intended use and availability, not task equivalence.
