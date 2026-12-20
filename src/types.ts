export type TaskType = 'chat' | 'classification' | 'summarisation' | 'code' | 'rag' | 'agentic';
export type Quality = 'frontier' | 'balanced' | 'economy';
export interface Model {
  id: string; provider: string; name: string; tier: 'frontier' | 'mid' | 'small';
  input: number; output: number; cachedInput?: number; batchDiscount?: number;
  quality: number; tasks: TaskType[]; source: string; sourceLabel: string;
}
export interface WorkloadLine {
  id: string; label: string; modelId: string; requests: number;
  inputTokens: number; outputTokens: number; task: TaskType; quality: Quality;
  repeatedPrefix: number; batchShare: number;
}
export interface LineResult {
  line: WorkloadLine; currentCost: number; recommended: Model;
  recommendedCost: number; downgradeSaving: number; cacheSaving: number;
  batchSaving: number; routingSaving: number; committedSaving: number;
  optimizedCost: number; options: Model[];
}
export interface Report {
  id: string; createdAt: string; lines: WorkloadLine[]; results: LineResult[];
  currentTotal: number; optimizedTotal: number; monthlySavings: number;
  annualSavings: number; levers: { label: string; value: number }[];
}
