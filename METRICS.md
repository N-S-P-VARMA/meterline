# Product metrics

## North Star
**Qualified, reviewable cost reports per month**: reports with enough workload detail to produce a defensible estimate and an explicit user action (share, save, or request follow-up). This reflects useful analysis and sales relevance better than daily active users; most teams only review API spend periodically.

## Three input metrics
1. **Workload completion rate:** visitors who finish a report divided by visitors who start input. This identifies form friction.
2. **Assumption correction rate:** share of AI-extracted fields edited before calculation. This measures intake trust and tells us where the prompt needs work.
3. **Qualified savings share:** completed reports with more than $1,000/month of estimated savings, with quality thresholds and source caveats intact. This helps Meterline focus sales attention without inflating the estimate.

## What to instrument first
Capture anonymous events for landing view, intake started, manual line added, AI parse success/failure, inferred field edited, report generated, report shared, lead submitted, and report savings band. Do not log raw prompts, customer content, email addresses or company names in analytics. Use a report ID and coarse spend bands. Add endpoint latency, rate-limit rejection and LLM daily spend metrics to operational dashboards.

## Change-direction threshold
If fewer than 20% of visitors who start a workload complete a report after 500 qualified visits, simplify the intake before buying traffic. If fewer than 5% of reports have a meaningful savings opportunity and users do not value the price-change alert, shift the product toward provider price-change monitoring or workload evaluation rather than lead qualification. These thresholds are initial hypotheses and should be revised after real user conversations.
