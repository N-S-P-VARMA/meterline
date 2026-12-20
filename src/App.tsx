import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Activity, ArrowDownRight, ArrowRight, BarChart3, Check, CircleHelp, Cpu, Gauge, Layers3, LockKeyhole, Menu, Plus, RefreshCw, Share2, Sparkles, Trash2, X } from 'lucide-react';
import { MODELS, PROVIDERS } from './data/models';
import { calculateReport } from './lib/engine';
import { loadDraft, saveDraft, saveReport } from './lib/storage';
import { money, compact } from './lib/format';
import { validateIntake, toWorkloadLines } from './lib/intake';
import type { TaskType, Quality, WorkloadLine, Report } from './types'; 

const newLine = (n:number):WorkloadLine => ({
  id:`workload-${n}`, label:n===1?'Production assistant':'New workload',
  modelId:'gpt-6.2-sol', requests:100000, inputTokens:1800, outputTokens:450,
  task:'chat', quality:'balanced', repeatedPrefix:.35, batchShare:.2
});
const tasks: {value:TaskType;label:string}[] = [
  {value:'chat',label:'Chat assistant'}, {value:'classification',label:'Classification / extraction'},
  {value:'summarisation',label:'Summarisation'}, {value:'code',label:'Code generation'},
  {value:'rag',label:'RAG / Q&A'}, {value:'agentic',label:'Agentic / multi-step'}
];
const qualities: {value:Quality;label:string}[] = [
  {value:'frontier',label:'Must stay frontier'}, {value:'balanced',label:'Good enough is fine'},
  {value:'economy',label:'Cheapest that works'}
];

function App() {
  const [lines,setLines]=useState<WorkloadLine[]>(()=>loadDraft() ?? [newLine(1)]);
  const [active,setActive]=useState<'workload'|'results'>('workload');
  const [intake,setIntake]=useState('');
  const [intakeState,setIntakeState]=useState('');
  const [busy,setBusy]=useState(false);
  const [report,setReport]=useState<Report|null>(null);
  const [leadOpen,setLeadOpen]=useState(false);
  const [email,setEmail]=useState('');
  const [company,setCompany]=useState('');
  const [leadState,setLeadState]=useState('');
  const [mobileNav,setMobileNav]=useState(false);

  useEffect(()=>saveDraft(lines),[lines]);
  const calculated=useMemo(()=>calculateReport(lines),[lines]);
  const update=(id:string,patch:Partial<WorkloadLine>)=>setLines(old=>old.map(l=>l.id===id?{...l,...patch}:l));
  const runAnalysis=()=>{ const r=calculateReport(lines,crypto.randomUUID()); saveReport(r); setReport(r); setActive('results'); window.history.replaceState({},'',`/report/${r.id}`); };
  const addLine=()=>setLines(old=>[...old,newLine(old.length+1)]);
  const removeLine=(id:string)=>setLines(old=>old.length>1?old.filter(l=>l.id!==id):old);

  async function parseIntake() {
    if(!intake.trim()) return;
    setBusy(true); setIntakeState('');
    try {
      const response=await fetch('/api/intake',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({description:intake})});
      if(!response.ok) throw new Error('AI intake is unavailable. Continue with the editable workload form.');
      const data=validateIntake(await response.json());
      setLines(toWorkloadLines(data)); setIntakeState('Review the extracted values below. Inferred fields are estimates — edit them before calculating.');
    } catch {
      setIntakeState('Plain-English extraction is unavailable right now. Your draft is safe; add or edit workload details manually below.');
    } finally { setBusy(false); }
  }
  async function captureLead(e:FormEvent) {
    e.preventDefault(); setLeadState('Saving…');
    try {
      const r=report ?? calculated;
      const response=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,company,reportId:r.id,monthlySavings:r.monthlySavings})});
      if(!response.ok) throw new Error('Lead endpoint unavailable');
      setLeadState('Your report link is on its way.'); setLeadOpen(false);
    } catch { setLeadState('Lead storage is not configured in this local preview. Your report remains available in this browser.'); }
  }
  const currentReport=report ?? calculated;
  const isShared=window.location.pathname.startsWith('/report/');
  useEffect(()=>{
    if(!isShared) return;
    const id=window.location.pathname.split('/').pop();
    try { const saved=JSON.parse(localStorage.getItem('meterline:reports:v1')||'{}'); if(saved[id]) setReport(saved[id] as Report); } catch {}
  },[isShared]);

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="/" aria-label="Meterline home"><span className="brand-mark"><Activity size={17}/></span><span>meterline<span className="brand-dot">.</span></span></a>
      <nav className={mobileNav?'nav-links open':'nav-links'}>
        <a href="#how-it-works">How it works</a><a href="#methodology">Methodology</a><a href="#pricing">Pricing data</a>
      </nav>
      <div className="top-actions"><span className="live-pill"><i/> Free tool · No sign-up</span><button className="icon-button mobile-menu" onClick={()=>setMobileNav(!mobileNav)} aria-label="Toggle navigation">{mobileNav?<X/>:<Menu/>}</button><a className="text-link" href="#pricing">Pricing data <ArrowRight size={14}/></a></div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> INFRASTRUCTURE COST INTELLIGENCE</div>
          <h1>Your LLM bill has<br/><em>room to move.</em></h1>
          <p className="hero-lede">A practical cost review for the models behind your product. Find waste, compare alternatives, and see what each optimization is actually worth.</p>
          <div className="hero-proof"><span><Check size={14}/> No account needed</span><span><Check size={14}/> Transparent assumptions</span><span><Check size={14}/> Math you can inspect</span></div>
        </div>
        <div className="hero-aside">
          <div className="aside-top"><span>THE COST REVIEW</span><span className="aside-number">01 / 04</span></div>
          <div className="aside-visual">
            <div className="visual-grid"/>
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="visual-core"><Cpu size={30}/></div>
            <div className="visual-tag tag-a"><span className="tag-dot teal"/> Model mix</div>
            <div className="visual-tag tag-b"><span className="tag-dot orange"/> Token spend</div>
            <div className="visual-tag tag-c"><span className="tag-dot blue"/> Routing</div>
          </div>
          <div className="aside-foot"><span>BUILT FOR TEAMS SHIPPING WITH AI</span><span>LLM COST REVIEW</span></div>
        </div>
      </section>

      <section className="workspace" id="optimizer">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line"/> COST WORKSPACE</div><h2>Start with your workload.</h2><p>Describe what runs in production. We'll map the cost levers without hiding the trade-offs.</p></div>
          <div className="step-indicator"><span className={active==='workload'?'step active':'step'}>01 <small>INPUT</small></span><span className="step-rule"/><span className={active==='results'?'step active':'step'}>02 <small>REVIEW</small></span></div>
        </div>
        <div className="workspace-grid">
          <div className="main-column">
            {active==='workload' ? <>
              <div className="intake-panel">
                <div className="panel-head"><div className="panel-icon"><Sparkles size={17}/></div><div><h3>Start with a description</h3><p>Give us the rough shape. You can correct every assumption before analysis.</p></div><span className="optional-label">OPTIONAL AI INTAKE</span></div>
                <textarea value={intake} onChange={e=>setIntake(e.target.value)} placeholder={'“We run a support bot on GPT-4-class models, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets.”'} rows={3}/>
                <div className="intake-bottom"><span><LockKeyhole size={13}/> Don't paste customer data or API keys.</span><button className="button button-dark button-small" disabled={busy||!intake.trim()} onClick={parseIntake}>{busy?'Reading workload…':<>Extract workload <ArrowRight size={14}/></>}</button></div>
                {intakeState&&<p className="inline-note">{intakeState}</p>}
              </div>

              <div className="workload-title"><div><span className="eyebrow">YOUR CURRENT STACK</span><h3>Workload lines <span className="count-badge">{lines.length}</span></h3></div><button className="button button-outline button-small" onClick={addLine}><Plus size={14}/> Add workload</button></div>
              {lines.map((line,index)=><article className="workload-card" key={line.id}>
                <div className="workload-card-head"><div className="line-number">{String(index+1).padStart(2,'0')}</div><div className="line-name"><input aria-label="Workload name" value={line.label} onChange={e=>update(line.id,{label:e.target.value})}/><span>WORKLOAD PROFILE</span></div><button className="icon-button muted" aria-label="Remove workload" onClick={()=>removeLine(line.id)}><Trash2 size={16}/></button></div>
                <div className="form-grid">
                  <label className="field span-2"><span>Provider & model</span><select value={line.modelId} onChange={e=>update(line.id,{modelId:e.target.value})}>{PROVIDERS.map(p=><optgroup key={p} label={p}>{MODELS.filter(m=>m.provider===p).map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</optgroup>)}</select></label>
                  <label className="field"><span>Requests / month</span><input type="number" min="1" value={line.requests} onChange={e=>update(line.id,{requests:Math.max(1,Number(e.target.value))})}/></label>
                  <label className="field"><span>Avg. input tokens / request</span><input type="number" min="1" value={line.inputTokens} onChange={e=>update(line.id,{inputTokens:Math.max(1,Number(e.target.value))})}/></label>
                  <label className="field"><span>Avg. output tokens / request</span><input type="number" min="1" value={line.outputTokens} onChange={e=>update(line.id,{outputTokens:Math.max(1,Number(e.target.value))})}/></label>
                  <label className="field"><span>Task type</span><select value={line.task} onChange={e=>update(line.id,{task:e.target.value as TaskType})}>{tasks.map(t=><option key={t.value} value={t.value}>{t.label}</option>)}</select></label>
                  <label className="field span-2"><span>Quality requirement</span><select value={line.quality} onChange={e=>update(line.id,{quality:e.target.value as Quality})}>{qualities.map(q=><option key={q.value} value={q.value}>{q.label}</option>)}</select></label>
                </div>
                <div className="range-fields">
                  <label className="range-field"><span><b>Repeated prompt prefix</b><strong>{Math.round(line.repeatedPrefix*100)}%</strong></span><input type="range" min="0" max="100" value={line.repeatedPrefix*100} onChange={e=>update(line.id,{repeatedPrefix:Number(e.target.value)/100})}/><small>System prompt or shared context that repeats.</small></label>
                  <label className="range-field"><span><b>Can wait up to 24 hours</b><strong>{Math.round(line.batchShare*100)}%</strong></span><input type="range" min="0" max="100" value={line.batchShare*100} onChange={e=>update(line.id,{batchShare:Number(e.target.value)/100})}/><small>Traffic eligible for asynchronous batch processing.</small></label>
                </div>
              </article>)}
              <div className="calculate-row"><div><span className="secure-caption"><LockKeyhole size={13}/> Your draft is saved in this browser.</span><span className="assumption-caption">Prices are indicative snapshots. Verify provider terms before committing.</span></div><button className="button button-accent" onClick={runAnalysis}>Review cost opportunities <ArrowRight size={16}/></button></div>
            </> : <Results report={currentReport} onBack={()=>setActive('workload')} onLead={()=>setLeadOpen(true)}/>}
          </div>

          <aside className="sidebar">
            <div className="side-card live-estimate">
              <div className="side-card-top"><span>LIVE ESTIMATE</span><Activity size={16}/></div>
              <div className="estimate-label">Current monthly spend</div><div className="estimate-value">{money(calculated.currentTotal)}</div>
              <div className="estimate-divider"/>
              <div className="estimate-row"><span>Workload lines</span><b>{lines.length}</b></div>
              <div className="estimate-row"><span>Monthly requests</span><b>{compact(lines.reduce((s,l)=>s+l.requests,0))}</b></div>
              <div className="estimate-row"><span>Potential monthly savings</span><b className="green">{money(calculated.monthlySavings)}</b></div>
              <button className="side-cta" onClick={active==='results'?()=>setActive('workload'):runAnalysis}>{active==='results'?'Edit workload':'Calculate opportunities'} <ArrowRight size={15}/></button>
            </div>
            <div className="side-card checklist">
              <div className="side-card-top"><span>WHAT WE CHECK</span><CircleHelp size={16}/></div>
              {['Model fit by task','Prompt cache economics','Batch eligibility','Simple / complex routing','Committed capacity discount'].map((x,i)=><div className="check-row" key={x}><span className="check-index">0{i+1}</span>{x}<Check size={14}/></div>)}
            </div>
            <div className="side-note"><div className="note-icon"><Gauge size={17}/></div><p><b>Clarity over hype.</b> Savings are calculated in sequence. We won't count the same token twice or recommend a smaller model against your stated quality bar.</p></div>
          </aside>
        </div>
      </section>

      <section className="method-section" id="how-it-works">
        <div className="method-intro"><div className="eyebrow"><span className="eyebrow-line"/> A BETTER WAY TO LOOK AT SPEND</div><h2>Five levers.<br/><em>One honest number.</em></h2><p>Cost optimization is rarely one magic model swap. We evaluate the changes in a deliberate order so the final number is useful, not inflated.</p></div>
        <div className="method-list">
          {[['01','Right-size the model','Find the lowest-priced model that clears your task and quality threshold.'],['02','Cache repeated context','Price repeated prefixes at the provider’s cache-read rate, not the standard input rate.'],['03','Batch what can wait','Apply asynchronous pricing only to the traffic you marked as non-urgent.'],['04','Route by complexity','Send a modest share of routine work to a smaller model; keep the rest on the selected model.'],['05','Price committed capacity','Show Meterline’s assumed 20% discount on the remaining spend.']].map(([n,t,d])=><div className="method-item" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowDownRight size={17}/></div>)}
        </div>
      </section>

      <section className="trust-strip" id="methodology"><div><span className="eyebrow">BUILT FOR DECISIONS, NOT DEMOS</span><h2>Show your working.</h2></div><div className="trust-point"><Layers3/><b>Provider-linked pricing</b><span>Every model points to its source rate card.</span></div><div className="trust-point"><BarChart3/><b>Deterministic math</b><span>LLMs never calculate your bill.</span></div><div className="trust-point"><RefreshCw/><b>Editable assumptions</b><span>Change inputs and rerun the estimate.</span></div></section>
      <section className="pricing-section" id="pricing"><div><div className="eyebrow"><span className="eyebrow-line"/> PRICING DATASET</div><h2>Rates should be inspectable.</h2><p>The included catalog is a dated working snapshot, not a live quote. Provider pricing, model availability, cache eligibility and batch terms can change.</p></div><div className="provider-links">{[...new Map(MODELS.map(m=>[m.provider,m])).values()].map(m=><a key={m.provider} href={m.source} target="_blank" rel="noreferrer">{m.provider}<ArrowRight size={13}/></a>)}</div></section>
    </main>
    <footer className="footer"><a className="brand" href="#"><span className="brand-mark"><Activity size={16}/></span><span>meterline<span className="brand-dot">.</span></span></a><span>Make every token count.</span><span>Independent estimate · Not a provider quote</span></footer>

    {leadOpen&&<div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setLeadOpen(false)}}><form className="lead-modal" onSubmit={captureLead}><button type="button" className="modal-close" onClick={()=>setLeadOpen(false)}><X size={18}/></button><div className="eyebrow">SAVE YOUR COST REVIEW</div><h2>Keep the numbers<br/><em>within reach.</em></h2><p>We'll email a link to your report. Your public report never includes your email or company name.</p><label className="field"><span>Work email</span><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com"/></label><label className="field"><span>Company <small>OPTIONAL</small></span><input value={company} onChange={e=>setCompany(e.target.value)} placeholder="Company name"/></label><button className="button button-accent full" type="submit">Email my report <ArrowRight size={15}/></button>{leadState&&<p className="inline-note">{leadState}</p>}<small className="privacy-copy"><LockKeyhole size={12}/> No spam. No public contact details.</small></form></div>}
    {leadState&&!leadOpen&&<div className="toast">{leadState}<button onClick={()=>setLeadState('')}><X size={14}/></button></div>}
  </div>;
}

function Results({report,onBack,onLead}:{report:Report;onBack:()=>void;onLead:()=>void}) {
  const [copied,setCopied]=useState(false);
  const share=async()=>{await navigator.clipboard.writeText(window.location.href);setCopied(true);setTimeout(()=>setCopied(false),1800)};
  const underFifty=report.monthlySavings<50;
  const overThousand=report.monthlySavings>1000;
  return <div className="results-view">
    <div className="results-head"><div><span className="eyebrow">YOUR COST REVIEW</span><h2>{underFifty?'A lean stack is already doing its job.':'There is money on the table.'}</h2><p>{underFifty?'Your current workload looks relatively efficient. We would not force a model change for marginal savings.':'Here is the sequence of changes that can lower your monthly run rate.'}</p></div><div className="result-actions"><button className="button button-outline button-small" onClick={onBack}>Edit inputs</button><button className="button button-dark button-small" onClick={share}><Share2 size={14}/>{copied?'Copied':'Share report'}</button></div></div>
    <div className="metric-grid"><div className="metric-card"><span>CURRENT MONTHLY SPEND</span><strong>{money(report.currentTotal)}</strong><small>Based on your current model mix</small></div><div className="metric-card featured"><span>OPTIMIZED MONTHLY SPEND</span><strong>{money(report.optimizedTotal)}</strong><small>Sequential estimate, after all levers</small></div><div className="metric-card"><span>ANNUAL SAVINGS</span><strong className="green">{money(report.annualSavings)}</strong><small>{report.currentTotal>0?Math.round(report.monthlySavings/report.currentTotal*100):0}% lower monthly run rate</small></div></div>
    <div className="report-section"><div className="report-section-title"><div><span className="eyebrow">SAVINGS COMPOSITION</span><h3>Where the change comes from</h3></div><span className="muted-caption">USD / MONTH</span></div><div className="lever-chart">{report.levers.map((l,i)=><div className="lever-row" key={l.label}><span>{l.label}</span><div className="lever-track"><div style={{width:`${report.monthlySavings?Math.max(0,l.value/report.monthlySavings*100):0}%`}}/></div><b>{money(l.value)}</b></div>)}</div><p className="chart-footnote">Model substitution is calculated first. Cache, batch, routing and committed capacity are applied to the remaining bill, so savings are not stacked on the same original spend.</p></div>
    <div className="report-section"><div className="report-section-title"><div><span className="eyebrow">LINE-BY-LINE</span><h3>What we'd change — and why</h3></div></div>
      {report.results.map((r,i)=><div className="recommendation" key={r.line.id}><div className="rec-number">0{i+1}</div><div className="rec-main"><div className="rec-top"><div><span className="rec-task">{r.line.label} · {r.line.task}</span><h4>{r.line.modelId===r.recommended.id?'Keep':'Move to'} {r.recommended.name}</h4></div><div className="rec-saving">{money(r.currentCost-r.optimizedCost)}<small>/ mo. potential</small></div></div><div className="rec-flow"><span>{MODELS.find(m=>m.id===r.line.modelId)?.name ?? r.line.modelId}<small>{money(r.currentCost)} / mo.</small></span><ArrowRight size={16}/><span className="rec-target">{r.recommended.name}<small>{money(r.recommendedCost)} before levers</small></span></div><p>{r.line.quality==='frontier'?'The selected quality bar is high, so the shortlist only includes models above the frontier threshold.':r.line.quality==='balanced'?'The recommendation clears the balanced quality floor and lowers token rates for this task profile.':'This workload is eligible for the lowest-cost options in the current catalog; validate quality on representative examples before switching.'}</p>
        <div className="option-table"><div className="option-header"><span>MODEL OPTION</span><span>QUALITY</span><span>INPUT / MTOK</span><span>OUTPUT / MTOK</span></div>{r.options.map(m=><div className="option-row" key={m.id}><span>{m.name}{m.id===r.recommended.id&&<i>RECOMMENDED</i>}</span><span>{m.quality}/100</span><span>{money(m.input)}</span><span>{money(m.output)}</span></div>)}</div>
      </div></div>)}
    </div>
    <div className="report-bottom"><div><span className="eyebrow">NEXT STEP</span><h3>{overThousand?'A workload this size deserves a capacity conversation.':underFifty?'Keep your stack under review.':'Save the report and share it with your team.'}</h3><p>{overThousand?'Meterline’s committed-capacity assumption could be worth exploring with a real usage profile.':underFifty?'Sign up to hear when a provider price change makes a meaningful difference.':'Email yourself a private link to this analysis.'}</p></div><button className="button button-accent" onClick={onLead}>{underFifty?'Get price-change updates':'Save report'} <ArrowRight size={15}/></button></div>
    <p className="disclaimer"><CircleHelp size={14}/> Estimates use catalog snapshots and simplified workload assumptions. They do not guarantee equivalent model quality, availability, or contractual pricing. Run evaluations before changing production traffic.</p>
  </div>;
}
export default App;
