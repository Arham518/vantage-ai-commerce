import { useState, useRef, useEffect } from 'react';
import { PageTitle, Badge, Button, Input, AITag, Icon, Select } from '../components/ui.jsx';
import { ProcessingIndicator } from '../components/ai.jsx';
import { Summary } from './Cart.jsx';
import { products, priceOf, fmt } from '../data/products.js';
import { ProductImage } from '../components/ProductImage.jsx';
import { useStore } from '../context/Store.jsx';

const STEPS = ['Understanding the goal', 'Searching the catalog', 'Comparing prices', 'Checking delivery dates', 'Waiting for your approval'];
const goals = ['Set up a home office', 'A weekend trip outfit', 'Gift for a coffee lover'];
const plans = { 'Set up a home office': ['p6', 'p5', 'p2'], 'A weekend trip outfit': ['p1', 'p8', 'p12'], 'Gift for a coffee lover': ['p11', 'p10', 'p2'] };

export default function Mission() {
  const { addToCart, toast } = useStore();
  const [goal, setGoal] = useState(goals[0]);
  const [budget, setBudget] = useState('400');
  const [err, setErr] = useState('');
  const [phase, setPhase] = useState('idle'); // idle running review done
  const [step, setStep] = useState(0);
  const [log, setLog] = useState([]);
  const [ok, setOk] = useState({});
  const t = useRef();
  useEffect(() => () => clearTimeout(t.current), []);
  const start = () => {
    const b = +budget; if (!b || b < 20) return setErr('Enter a budget of at least $20.'); setErr('');
    setPhase('running'); setStep(0); setLog(['Mission started']);
    let i = 0; const next = () => { i++; setStep(i); setLog((l) => [...l, STEPS[i - 1] + ' ... done']); if (i < STEPS.length - 1) t.current = setTimeout(next, 800); else { setPhase('review'); setOk(Object.fromEntries(plans[goal].map((id) => [id, true]))); } };
    t.current = setTimeout(next, 800);
  };
  const cancel = () => { clearTimeout(t.current); setPhase('idle'); setLog([]); };
  const items = plans[goal].map((id) => products.find((p) => p.id === id)).filter((p) => ok[p.id] !== undefined);
  const chosen = items.filter((p) => ok[p.id]);
  const total = chosen.reduce((n, p) => n + priceOf(p), 0);
  const over = total > +budget;
  const approve = () => { chosen.forEach((p) => addToCart({ id: p.id, color: p.colors[0], size: p.sizes[0] || '' })); setPhase('done'); toast('success', 'Mission approved', 'Items were added to your cart. Nothing was paid.'); };
  return (
    <div className="container" style={{ paddingBottom: 32 }}>
      <PageTitle eyebrow="Autonomous shopping" title="Give it a goal and a budget" sub="The mission searches, compares and builds a basket. Payment always needs your approval.">
        <Badge kind="warning">Simulated progress</Badge>
      </PageTitle>
      <div className="grid" id="ms" style={{ gridTemplateColumns: '360px minmax(0,1fr)', alignItems: 'start', marginTop: 24 }}>
        <div className="card stack g4"><Select label="Goal" value={goal} onChange={(g) => { setGoal(g); setPhase('idle'); setLog([]); }} options={goals.map((g) => ({ value: g, label: g }))} />
          <Input label="Budget (USD)" inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value.replace(/\D/g, ''))} error={err} />
          {phase === 'running' ? <Button variant="secondary" onClick={cancel}>Cancel mission</Button> : <Button icon="clock" onClick={start}>{phase === 'idle' ? 'Start mission' : 'Run again'}</Button>}
          <div className="stack g2"><b className="text-body-sm">Mission log</b><div className="logbox" style={{ height: 180 }}>{log.length ? log.map((l, i) => <div key={i}><span className="ok">$</span> {l}</div>) : <span style={{ color: '#9A9A93' }}>No activity yet.</span>}</div></div></div>
        <div className="stack g4">
          {phase === 'idle' && <div className="empty card"><Icon n="clock" s={36} c="var(--color-text-muted)" /><b className="text-h4">No mission running</b><span className="muted">Choose a goal and press Start.</span></div>}
          {phase === 'running' && <div className="card stack g4"><div className="row g2"><AITag /><b>Mission in progress</b></div><ProcessingIndicator steps={STEPS} active={step} /></div>}
          {(phase === 'review' || phase === 'done') && <div className="grid" id="rv" style={{ gridTemplateColumns: 'minmax(0,1fr) 320px', alignItems: 'start' }}>
            <div className="stack g3"><div className="row g2"><AITag /><b>Proposed basket</b></div>
              {plans[goal].map((id) => { const p = products.find((x) => x.id === id); return <div key={id} className="cartitem"><div className="ph"><ProductImage p={p} size={160} className="fill" /></div><div className="stack grow"><b className="text-body-sm">{p.name}</b><span className="muted text-caption">{p.delivery} delivery. Matches your goal.</span></div><span className="tnum" style={{ fontWeight: 600 }}>{fmt(priceOf(p))}</span>
                <label className="check"><input type="checkbox" checked={!!ok[id]} disabled={phase === 'done'} onChange={(e) => setOk({ ...ok, [id]: e.target.checked })} />Include</label></div>; })}
              {over && <div className="toast error" style={{ animation: 'none' }} role="alert"><Icon n="alert" s={20} c="#A4200F" /><b>Over budget by {fmt(total - +budget)}. Untick an item.</b></div>}</div>
            <Summary title="Approve mission" subtotal={total} shipping={0}>
              <span className="muted text-caption">Approving only adds items to your cart. You still check out yourself.</span>
              <Button disabled={phase === 'done' || over || chosen.length === 0} onClick={approve}>{phase === 'done' ? 'Approved' : 'Approve and add to cart'}</Button>
              <Button variant="ghost" onClick={cancel}>Discard</Button></Summary></div>}
        </div>
      </div>
      <style>{`@media(max-width:1023px){#ms,#rv{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
