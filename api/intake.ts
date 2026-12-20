import type { VercelRequest, VercelResponse } from '@vercel/node';
import { z } from 'zod';

const requestSchema = z.object({ description: z.string().min(12).max(4000) });
const outputSchema = z.object({ workloads: z.array(z.object({
  label:z.string().min(1).max(80), provider:z.string(), modelId:z.string(),
  requests:z.number().int().positive(), inputTokens:z.number().int().positive(), outputTokens:z.number().int().positive(),
  task:z.enum(['chat','classification','summarisation','code','rag','agentic']),
  quality:z.enum(['frontier','balanced','economy']), repeatedPrefix:z.number().min(0).max(1),
  batchShare:z.number().min(0).max(1), inferred:z.array(z.string()).default([])
})).min(1).max(12) });

const systemPrompt = `You convert a plain-English LLM API workload description into structured workload lines.
Return ONLY JSON matching {"workloads":[{"label":"...","provider":"...","modelId":"...","requests":1,"inputTokens":1,"outputTokens":1,"task":"chat|classification|summarisation|code|rag|agentic","quality":"frontier|balanced|economy","repeatedPrefix":0,"batchShare":0,"inferred":["field"]}]}.
Use only model IDs from this list: gpt-6.3-astra,gpt-6.2-sol,gpt-6-luna,claude-opus-5-5,claude-sonnet-5-5,claude-haiku-5-5,gemini-3-pro,gemini-3-flash,gemini-3-flash-lite,mistral-large-4,mistral-small-4,ministral-3-3b,deepseek-v4-pro,deepseek-v4-flash,deepseek-v4-flash-small,groq-llama-3-3-70b,groq-llama-4-scout,groq-llama-3-8b.
If a detail is missing, choose conservative estimates and list every inferred field. Do not claim inferred values were supplied by the user. Map vague "GPT-4-class" to gpt-6.2-sol only as an editable placeholder.`;

export default async function handler(req:VercelRequest,res:VercelResponse) {
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  const parsed=requestSchema.safeParse(req.body);
  if(!parsed.success) return res.status(400).json({error:'Description must be 12–4,000 characters.'});
  if(!process.env.LLM_API_KEY) return res.status(503).json({error:'AI intake is not configured.'});
  const base=(process.env.LLM_BASE_URL||'https://api.openai.com/v1').replace(/\/$/,'');
  try {
    const upstream=await fetch(`${base}/chat/completions`,{
      method:'POST',headers:{'Authorization':`Bearer ${process.env.LLM_API_KEY}`,'Content-Type':'application/json'},
      body:JSON.stringify({model:process.env.LLM_MODEL||'gpt-4.1-mini',temperature:0,response_format:{type:'json_object'},
        messages:[{role:'system',content:systemPrompt},{role:'user',content:parsed.data.description}]})
    ,signal:AbortSignal.timeout(12000)});
    if(!upstream.ok) return res.status(502).json({error:'Intake provider unavailable.'});
    const body=await upstream.json() as {choices?:{message?:{content?:string}}[]};
    const content=body.choices?.[0]?.message?.content;
    if(!content) return res.status(502).json({error:'Empty model response.'});
    const data=outputSchema.parse(JSON.parse(content));
    return res.status(200).json(data);
  } catch { return res.status(502).json({error:'Intake timed out or returned invalid data.'}); }
}
