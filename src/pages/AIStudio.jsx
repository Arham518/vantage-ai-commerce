import { useState, useRef, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ChatBubble, PromptInput, ProcessingIndicator, RecommendationCard, ProductComparison } from '../components/ai.jsx';
import { Badge, Icon, Button, PageTitle } from '../components/ui.jsx';
import { products, priceOf, fmt } from '../data/products.js';
import { useStore } from '../context/Store.jsx';

const STEPS = ['Understanding your request', 'Searching the catalog', 'Filtering by budget and style', 'Choosing the best matches'];

function pick(query, budget) {
  const t = query.toLowerCase();
  const m = t.match(/under \$?(\d+)/); const cap = m ? +m[1] : budget || 1e9;
  const words = t.split(/\W+/).filter((w) => w.length > 2);
  const scored = products.filter((p) => p.stock > 0 && priceOf(p) <= cap).map((p) => {
    const hay = (p.name + ' ' + p.category + ' ' + p.material + ' ' + p.mood.join(' ') + ' ' + p.blurb).toLowerCase();
    return { p, s: words.reduce((n, w) => n + (hay.includes(w) ? 1 : 0), 0) + p.rating / 10 };
  }).sort((a, b) => b.s - a.s);
  return scored.slice(0, 3).map((x, i) => ({ p: x.p, match: Math.max(70, 94 - i * 7 - Math.round(Math.random() * 3)) }));
}

export default function AIStudio() {
  const [sp] = useSearchParams();
  const [msgs, setMsgs] = useState([{ role: 'assistant', text: 'Tell me what you are looking for, your budget and style. I search the sample catalog; nothing here calls a real model yet.', chips: ['A warm lamp for a small desk, under $60', 'Home office setup under $200', 'Linen outfit for summer'] }]);
  const [val, setVal] = useState(sp.get('q') || '');
  const [budget, setBudget] = useState(0);
  const [image, setImage] = useState('');
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(0);
  const [sel, setSel] = useState([]); const [cmp, setCmp] = useState([]);
  const [fail, setFail] = useState(null);
  const timer = useRef(); const end = useRef();
  const { addToCart, lines } = useStore();
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [msgs, step, busy]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const run = (text) => {
    const q = text.trim(); if (!q) return;
    setMsgs((m) => [...m.filter((x) => x.state !== 'error'), { role: 'user', text: q }]); setVal(''); setBusy(true); setStep(0); setFail(null);
    let i = 0;
    const tick = () => {
      i++; setStep(i);
      if (i < STEPS.length) timer.current = setTimeout(tick, 650);
      else timer.current = setTimeout(() => {
        setBusy(false);
        if (/error|fail/i.test(q)) { setMsgs((m) => [...m, { role: 'assistant', state: 'error', retry: q }]); return; }
        const recs = pick(q, budget);
        const total = recs.reduce((n, r) => n + priceOf(r.p), 0);
        setMsgs((m) => [...m, { role: 'assistant', text: recs.length ? `I found ${recs.length} items that fit ${fmt(total).replace('.00', '')} in total. ${recs[0].p.name} is my top match.` : 'I could not find a match in budget. Try a higher budget or fewer constraints.', recs, chips: ['Under $100', 'In linen', 'Show 3 outfits'] }]);
      }, 500);
    };
    timer.current = setTimeout(tick, 650);
  };
  const stop = () => { clearTimeout(timer.current); setBusy(false); setMsgs((m) => [...m, { role: 'assistant', text: 'Stopped. Ask again whenever you are ready.' }]); };
  useEffect(() => { if (sp.get('q')) { const t = setTimeout(() => run(sp.get('q')), 400); return () => clearTimeout(t); } }, []);
  const cmpItems = cmp.map((id) => products.find((p) => p.id === id));
  return (
    <div className="container" style={{ paddingBottom: 32 }}>
      <PageTitle eyebrow="AI Shopping Studio" title="Ask for what you need" sub="Prompts return real products from the sample catalog with a match score and a reason.">
        <Badge kind="warning">Placeholder: no model connected</Badge>
      </PageTitle>
      <div className="grid" id="ai-grid" style={{ gridTemplateColumns: 'minmax(0,1fr) 340px', alignItems: 'start', marginTop: 16 }}>
        <div className="card stack g4" style={{ minHeight: 520 }}>
          <div className="stack g4" aria-live="polite">
            {msgs.map((m, i) => m.role === 'user' ? <ChatBubble key={i} role="user">{m.text}</ChatBubble> : (
              <div key={i} className="stack g3" style={{ alignSelf: 'stretch' }}>
                <ChatBubble state={m.state} chips={m.chips} onChip={run} onRetry={() => run(m.retry.replace(/error|fail/gi, ''))}>{m.text}</ChatBubble>
                {m.recs && <div className="grid grid-3 keep" style={{ gap: 12 }}>{m.recs.map(({ p, match }) => (
                  <RecommendationCard key={p.id} p={p} match={match} reason={`${p.blurb} Fits ${fmt(priceOf(p)).replace('.00', '')}.`}
                    added={sel.includes(p.id)} compared={cmp.includes(p.id)}
                    onAdd={() => { setSel([...sel, p.id]); addToCart({ id: p.id, color: p.colors[0], size: p.sizes[0] || '' }); }}
                    onCompare={() => setCmp(cmp.includes(p.id) ? cmp.filter((x) => x !== p.id) : [...cmp, p.id].slice(-3))} />))}</div>}
              </div>
            ))}
            {busy && <div className="bubble-ai"><div className="row g2"><span className="badge ai">AI</span><span className="muted text-caption">Assistant</span></div><ProcessingIndicator steps={STEPS} active={step} /></div>}
            <div ref={end} />
          </div>
          <div style={{ marginTop: 'auto' }}>
            <PromptInput value={val} onChange={setVal} onSend={() => run(val)} onStop={stop} busy={busy} budget={budget} setBudget={setBudget} image={image} onImage={setImage} />
          </div>
        </div>
        <aside className="stack g4" style={{ position: 'sticky', top: 80 }}>
          <div className="card stack g3"><b>Compare ({cmpItems.length}/3)</b>{cmpItems.length < 2 ? <span className="muted text-body-sm">Tick Compare on two or three recommendations to see them side by side.</span> : <div className="scroll-x"><ProductComparison items={cmpItems} pickId={cmpItems.slice().sort((a, b) => b.rating - a.rating)[0].id} verdict="The highest rated option is picked." /></div>}</div>
          <div className="card stack g2"><b>Cart</b><span className="muted text-body-sm">{lines.length} items in your cart.</span><Link className="btn btn-secondary btn-sm" to="/cart">View cart</Link></div>
        </aside>
      </div>
      <style>{`@media(max-width:1023px){#ai-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
