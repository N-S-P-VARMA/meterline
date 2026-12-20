import type { Model, TaskType } from '../types';

const broad: TaskType[] = ['chat','classification','summarisation','code','rag','agentic'];
const routine: TaskType[] = ['classification','summarisation','chat','rag'];
const codeTasks: TaskType[] = ['code','agentic','chat'];

export const MODELS: Model[] = [
  { id:'gpt-6.3-astra', provider:'OpenAI', name:'GPT-6.3 Astra', tier:'frontier', input:8, output:40, cachedInput:.4, batchDiscount:.5, quality:98, tasks:broad, source:'https://developers.openai.com/api/docs/pricing', sourceLabel:'OpenAI pricing' },
  { id:'gpt-6.2-sol', provider:'OpenAI', name:'GPT-6.2 Sol', tier:'mid', input:2, output:10, cachedInput:.1, batchDiscount:.5, quality:91, tasks:broad, source:'https://developers.openai.com/api/docs/pricing', sourceLabel:'OpenAI pricing' },
  { id:'gpt-6-luna', provider:'OpenAI', name:'GPT-6 Luna', tier:'small', input:.1, output:.5, cachedInput:.01, batchDiscount:.5, quality:78, tasks:routine, source:'https://developers.openai.com/api/docs/pricing', sourceLabel:'OpenAI pricing' },

  { id:'claude-opus-5-5', provider:'Anthropic', name:'Claude Opus 5.5', tier:'frontier', input:4, output:20, cachedInput:.2, batchDiscount:.5, quality:98, tasks:broad, source:'https://platform.claude.com/docs/en/about-claude/pricing', sourceLabel:'Anthropic pricing' },
  { id:'claude-sonnet-5-5', provider:'Anthropic', name:'Claude Sonnet 5.5', tier:'mid', input:2, output:10, cachedInput:.1, batchDiscount:.5, quality:92, tasks:broad, source:'https://platform.claude.com/docs/en/about-claude/pricing', sourceLabel:'Anthropic pricing' },
  { id:'claude-haiku-5-5', provider:'Anthropic', name:'Claude Haiku 5.5', tier:'small', input:.1, output:.5, cachedInput:.01, batchDiscount:.5, quality:79, tasks:routine, source:'https://platform.claude.com/docs/en/about-claude/pricing', sourceLabel:'Anthropic pricing' },

  { id:'gemini-3-pro', provider:'Google', name:'Gemini 3 Pro', tier:'frontier', input:2, output:12, cachedInput:.2, batchDiscount:.5, quality:96, tasks:broad, source:'https://ai.google.dev/gemini-api/docs/pricing', sourceLabel:'Google pricing' },
  { id:'gemini-3-flash', provider:'Google', name:'Gemini 3 Flash', tier:'mid', input:.5, output:3, cachedInput:.05, batchDiscount:.5, quality:89, tasks:broad, source:'https://ai.google.dev/gemini-api/docs/pricing', sourceLabel:'Google pricing' },
  { id:'gemini-3-flash-lite', provider:'Google', name:'Gemini 3 Flash-Lite', tier:'small', input:.1, output:.4, cachedInput:.025, batchDiscount:.5, quality:77, tasks:routine, source:'https://ai.google.dev/gemini-api/docs/pricing', sourceLabel:'Google pricing' },

  { id:'mistral-large-4', provider:'Mistral', name:'Mistral Large 4', tier:'frontier', input:.7, output:2.1, cachedInput:.07, batchDiscount:.5, quality:91, tasks:broad, source:'https://docs.mistral.ai/inference/pricing', sourceLabel:'Mistral pricing' },
  { id:'mistral-small-4', provider:'Mistral', name:'Mistral Small 4', tier:'mid', input:.15, output:.6, cachedInput:.015, batchDiscount:.5, quality:84, tasks:broad, source:'https://docs.mistral.ai/inference/pricing', sourceLabel:'Mistral pricing' },
  { id:'ministral-3-3b', provider:'Mistral', name:'Ministral 3 3B', tier:'small', input:.1, output:.1, cachedInput:.01, batchDiscount:.5, quality:73, tasks:routine, source:'https://docs.mistral.ai/inference/pricing', sourceLabel:'Mistral pricing' },

  { id:'deepseek-v4-pro', provider:'DeepSeek', name:'DeepSeek V4-Pro', tier:'frontier', input:.66, output:1.98, cachedInput:.022, quality:93, tasks:broad, source:'https://api-docs.deepseek.com/quick_start/pricing/', sourceLabel:'DeepSeek pricing' },
  { id:'deepseek-v4-flash', provider:'DeepSeek', name:'DeepSeek V4.1-Flash', tier:'mid', input:.15, output:.6, cachedInput:.003, quality:84, tasks:broad, source:'https://api-docs.deepseek.com/quick_start/pricing/', sourceLabel:'DeepSeek pricing' },
  { id:'deepseek-v4-flash-small', provider:'DeepSeek', name:'DeepSeek V4.1-Flash (economy profile)', tier:'small', input:.15, output:.6, cachedInput:.003, quality:79, tasks:routine, source:'https://api-docs.deepseek.com/quick_start/pricing/', sourceLabel:'DeepSeek pricing' },

  { id:'groq-llama-3-3-70b', provider:'Groq · Llama', name:'Llama 3.3 70B', tier:'frontier', input:.59, output:.79, quality:88, tasks:broad, source:'https://groq.com/pricing/', sourceLabel:'Groq pricing' },
  { id:'groq-llama-4-scout', provider:'Groq · Llama', name:'Llama 4 Scout', tier:'mid', input:.11, output:.34, quality:82, tasks:broad, source:'https://groq.com/pricing/', sourceLabel:'Groq pricing' },
  { id:'groq-llama-3-8b', provider:'Groq · Llama', name:'Llama 3.1 8B', tier:'small', input:.05, output:.08, quality:70, tasks:routine, source:'https://groq.com/pricing/', sourceLabel:'Groq pricing' },

  { id:'claude-code-aux', provider:'Anthropic', name:'Claude Sonnet 5.5 (code profile)', tier:'mid', input:2, output:10, cachedInput:.1, batchDiscount:.5, quality:94, tasks:codeTasks, source:'https://platform.claude.com/docs/en/about-claude/pricing', sourceLabel:'Anthropic pricing' }
];

export const QUALITY_MIN: Record<string, number> = { frontier: 95, balanced: 82, economy: 0 };
export const PROVIDERS = [...new Set(MODELS.map(m => m.provider))];
