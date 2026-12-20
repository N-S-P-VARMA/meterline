import type { VercelRequest, VercelResponse } from '@vercel/node';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';

const schema=z.object({email:z.string().email().max(254),company:z.string().max(120).optional(),reportId:z.string().max(80),monthlySavings:z.number().nonnegative().max(1e9)});
const ipHits=new Map<string,{count:number;reset:number}>();
export default async function handler(req:VercelRequest,res:VercelResponse) {
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  const ip=(req.headers['x-forwarded-for'] as string||'unknown').split(',')[0].trim();
  const now=Date.now(),bucket=ipHits.get(ip);
  if(bucket&&bucket.reset>now&&bucket.count>=5) return res.status(429).json({error:'Please try again later.'});
  ipHits.set(ip,{count:bucket&&bucket.reset>now?bucket.count+1:1,reset:now+60*60*1000});
  const parsed=schema.safeParse(req.body);
  if(!parsed.success) return res.status(400).json({error:'Invalid lead details.'});
  if(!process.env.SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY) return res.status(503).json({error:'Lead storage is not configured.'});
  const supabase=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
  const {error}=await supabase.from('leads').insert({email:parsed.data.email,company:parsed.data.company||null,report_id:parsed.data.reportId,monthly_savings:parsed.data.monthlySavings});
  if(error) return res.status(500).json({error:'Could not save lead.'});
  if(process.env.RESEND_API_KEY&&process.env.RESEND_FROM_EMAIL) {
    await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},
      body:JSON.stringify({from:process.env.RESEND_FROM_EMAIL,to:parsed.data.email,subject:'Your Meterline cost review',html:`<p>Your cost review is ready.</p><p><a href="${process.env.APP_URL||'https://your-domain.example'}/report/${encodeURIComponent(parsed.data.reportId)}">Open your report</a></p>`})});
  }
  return res.status(200).json({ok:true});
}
