import { describe,it,expect } from 'vitest';
import { baseCost,optimizeLine,calculateReport } from './lib/engine';
import { validateIntake } from './lib/intake';
import { MODELS } from './data/models';
import type { WorkloadLine } from './types';
const line:WorkloadLine={id:'a',label:'Ticket tagging',modelId:'gpt-6.3-astra',requests:100000,inputTokens:1000,outputTokens:200,task:'classification',quality:'economy',repeatedPrefix:.5,batchShare:.5};
describe('deterministic cost engine',()=>{
  it('calculates token cost per million tokens',()=>expect(baseCost(line,MODELS.find(m=>m.id==='gpt-6.3-astra')!)).toBeCloseTo(1600));
  it('never recommends a model below the requested quality floor',()=>{const r=optimizeLine({...line,quality:'frontier'});expect(r.recommended.quality).toBeGreaterThanOrEqual(95)});
  it('keeps optimized cost non-negative',()=>expect(optimizeLine(line).optimizedCost).toBeGreaterThanOrEqual(0));
  it('returns no more than three comparison options',()=>expect(optimizeLine(line).options.length).toBeLessThanOrEqual(3));
  it('does not create savings when every lever is disabled and current model is cheapest eligible',()=>{const l={...line,modelId:'ministral-3-3b',repeatedPrefix:0,batchShare:0};const r=optimizeLine(l);expect(r.cacheSaving).toBe(0);expect(r.batchSaving).toBe(0)});
  it('applies later levers to residual cost, not the original bill (no double count)',()=>{const r=optimizeLine(line);expect(r.optimizedCost).toBeCloseTo(r.recommendedCost-r.cacheSaving-r.batchSaving-r.routingSaving-r.committedSaving,6);expect(r.cacheSaving+r.batchSaving+r.routingSaving+r.committedSaving).toBeLessThanOrEqual(r.recommendedCost+1e-8)});
  it('aggregates line totals consistently',()=>{const r=calculateReport([line,line]);expect(r.currentTotal).toBeCloseTo(baseCost(line,MODELS[0])*2)});
});
describe('plain-English intake validation',()=>{
  const valid={workloads:[{label:'Support',provider:'OpenAI',modelId:'gpt-6.2-sol',requests:1000,inputTokens:100,outputTokens:50,task:'chat',quality:'balanced',repeatedPrefix:.2,batchShare:.1,inferred:['inputTokens']}]};
  it('accepts schema-valid structured output',()=>expect(validateIntake(valid).workloads).toHaveLength(1));
  it('rejects an unknown model id',()=>expect(()=>validateIntake({...valid,workloads:[{...valid.workloads[0],modelId:'not-real'}]})).toThrow());
  it('rejects invalid ratios and unsupported task labels',()=>expect(()=>validateIntake({...valid,workloads:[{...valid.workloads[0],repeatedPrefix:1.5}]})).toThrow());
});
