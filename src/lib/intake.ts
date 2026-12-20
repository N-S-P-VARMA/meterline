import { z } from 'zod';
import type { WorkloadLine } from '../types';
import { MODELS } from '../data/models';

const schema = z.object({
  workloads: z.array(z.object({
    label: z.string().min(1).max(80),
    provider: z.string(),
    modelId: z.string(),
    requests: z.number().int().positive().max(1_000_000_000),
    inputTokens: z.number().int().positive().max(2_000_000),
    outputTokens: z.number().int().positive().max(2_000_000),
    task: z.enum(['chat','classification','summarisation','code','rag','agentic']),
    quality: z.enum(['frontier','balanced','economy']),
    repeatedPrefix: z.number().min(0).max(1),
    batchShare: z.number().min(0).max(1),
    inferred: z.array(z.string()).default([])
  })).min(1).max(12)
});
export type ParsedIntake = z.infer<typeof schema>;
export function validateIntake(value: unknown): ParsedIntake {
  const parsed = schema.parse(value);
  for (const item of parsed.workloads) {
    if (!MODELS.some(m => m.id === item.modelId)) throw new Error(`Unknown model: ${item.modelId}`);
  }
  return parsed;
}
export function toWorkloadLines(parsed: ParsedIntake): WorkloadLine[] {
  return parsed.workloads.map((w,i)=>({
    id:`intake-${i+1}`, label:w.label, modelId:w.modelId, requests:w.requests,
    inputTokens:w.inputTokens, outputTokens:w.outputTokens, task:w.task, quality:w.quality,
    repeatedPrefix:w.repeatedPrefix, batchShare:w.batchShare
  }));
}
