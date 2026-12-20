import type { LineResult, Model, Report, WorkloadLine } from '../types';
import { MODELS, QUALITY_MIN } from '../data/models';

const perMillion = (tokens: number, rate: number) => tokens / 1_000_000 * rate;
export function baseCost(line: WorkloadLine, model: Model): number {
  return perMillion(line.requests * line.inputTokens, model.input) +
    perMillion(line.requests * line.outputTokens, model.output);
}
export function optimizeLine(line: WorkloadLine, catalog: Model[] = MODELS): LineResult {
  const current = catalog.find(m => m.id === line.modelId) ?? catalog[0];
  const minQuality = QUALITY_MIN[line.quality];
  const eligible = catalog.filter(m => m.tasks.includes(line.task) && m.quality >= minQuality);
  const options = [...eligible].sort((a,b) => baseCost(line,a)-baseCost(line,b)).slice(0,3);
  const recommended = options[0] ?? current;
  const currentCost = baseCost(line,current);
  const recommendedCost = baseCost(line,recommended);
  // Sequential, non-overlapping levers: model substitution first; then cache, batch and routing
  // are calculated on the remaining recommended-model bill. Routing only touches the non-batch,
  // non-cached residual and is deliberately capped to 20% of requests.
  const downgradeSaving = Math.max(0, currentCost - recommendedCost);
  const cacheableInput = line.requests * line.inputTokens * line.repeatedPrefix;
  const cacheRate = recommended.cachedInput ?? recommended.input * .5;
  const cacheSaving = Math.min(recommendedCost, perMillion(cacheableInput, Math.max(0, recommended.input-cacheRate)));
  const afterCache = Math.max(0, recommendedCost-cacheSaving);
  const batchRate = recommended.batchDiscount ?? .5;
  const batchSaving = Math.min(afterCache, afterCache * line.batchShare * batchRate);
  const afterBatch = Math.max(0, afterCache-batchSaving);
  const routingShare = line.task === 'classification' || line.task === 'summarisation' ? .2 : .1;
  const routingSaving = Math.min(afterBatch, afterBatch * routingShare * .35);
  const afterRouting = Math.max(0, afterBatch-routingSaving);
  const committedSaving = afterRouting * .2;
  const optimizedCost = Math.max(0, afterRouting-committedSaving);
  return {
    line, currentCost, recommended, recommendedCost, downgradeSaving, cacheSaving,
    batchSaving, routingSaving, committedSaving, optimizedCost, options
  };
}
export function calculateReport(lines: WorkloadLine[], id = 'preview'): Report {
  const results = lines.map(line => optimizeLine(line));
  const currentTotal = results.reduce((s,r)=>s+r.currentCost,0);
  const optimizedTotal = results.reduce((s,r)=>s+r.optimizedCost,0);
  const levers = [
    {label:'Model right-sizing',value:results.reduce((s,r)=>s+r.downgradeSaving,0)},
    {label:'Prompt caching',value:results.reduce((s,r)=>s+r.cacheSaving,0)},
    {label:'Batch processing',value:results.reduce((s,r)=>s+r.batchSaving,0)},
    {label:'Smart routing',value:results.reduce((s,r)=>s+r.routingSaving,0)},
    {label:'Committed capacity',value:results.reduce((s,r)=>s+r.committedSaving,0)}
  ];
  return { id, createdAt:new Date().toISOString(), lines, results, currentTotal, optimizedTotal,
    monthlySavings:Math.max(0,currentTotal-optimizedTotal), annualSavings:Math.max(0,currentTotal-optimizedTotal)*12, levers };
}
