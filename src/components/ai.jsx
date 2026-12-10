import { useState, useEffect } from 'react';
import { Icon, AITag, Button, Rating, Checkbox, Badge } from './ui.jsx';
import { ProductImage } from './ProductImage.jsx';
import { fmt, priceOf } from '../data/products.js';

export function ChatBubble({ role = 'assistant', state = 'default', children, chips, onChip, onRetry }) {
  if (role === 'user') return <div className="bubble-user">{children}</div>;
  return (
    <div className={`bubble-ai ${state === 'error' ? 'error' : ''}`}>
      <div className="row g2"><AITag /><span className="muted text-caption">Assistant</span></div>
      {state === 'streaming' ? <div>{children} <span className="cursor" /></div> : state === 'error' ? (
        <div><b style={{ color: 'var(--color-danger)' }}>The assistant could not answer.</b> Check your connection and retry.</div>
      ) : <div>{children}</div>}
      {chips && <div className="row wrap g2">{chips.map((c) => <button key={c} className="chip ai" onClick={() => onChip?.(c)}>{c}</button>)}</div>}
      {state === 'error' && <Button variant="secondary" size="sm" onClick={onRetry} style={{ alignSelf: 'flex-start' }}>Retry</Button>}
    </div>
  );
}

export function PromptInput({ value, onChange, onSend, onStop, busy, budget, setBudget, placeholder = 'Describe what you are looking for', image, onImage, max = 500 }) {
  const over = value.length > max;
  return (
    <form className={`prompt ${busy ? 'busy' : ''} ${over ? 'err' : ''}`} onSubmit={(e) => { e.preventDefault(); if (!over && value.trim() && !busy) onSend(); }}>
      <label className="sr" htmlFor="prompt">Prompt</label>
      <textarea id="prompt" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} disabled={busy} rows={2}
        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.currentTarget.form.requestSubmit(); } }} />
      <div className="row between wrap g3">
        <div className="row wrap g2">
          {setBudget && <button type="button" className="chip" onClick={() => setBudget(budget ? 0 : 60)}>{budget ? `Budget $${budget}` : 'Budget: any'}</button>}
          <button type="button" className="chip" onClick={() => document.getElementById('prompt-img')?.click()}><Icon n="camera" s={16} />{image ? image : 'Add image'}</button>
          <input id="prompt-img" type="file" accept="image/*" className="sr" tabIndex={-1} onChange={(e) => onImage?.(e.target.files[0]?.name)} />
        </div>
        {busy ? <Button variant="secondary" size="sm" icon="stop" type="button" onClick={onStop}>Stop</Button> : <Button size="sm" icon="send" disabled={!value.trim()}>Send</Button>}
      </div>
      {over && <span className="err-text" role="alert">Please shorten your request to {max} characters.</span>}
    </form>
  );
}

export function ProcessingIndicator({ steps, active }) {
  return (
    <ol className="steps stack g3" style={{ margin: 0, padding: 0 }} aria-label="Progress">
      {steps.map((s, i) => {
        const st = active > i ? 'done' : active === i ? 'active' : 'wait';
        return <li key={s} className={st}><span className="step-dot">{st === 'done' && <Icon n="check" s={13} c="#fff" w={2.5} />}</span>{s}</li>;
      })}
    </ol>
  );
}

export function RecommendationCard({ p, match = 90, reason, added, compared, onAdd, onCompare }) {
  return (
    <div className={`rec ${added ? 'sel' : ''}`}>
      <div className="row g3" style={{ alignItems: 'flex-start' }}>
        <div style={{ width: 72, height: 72, borderRadius: 10, background: 'var(--img-1)', flex: 'none', position: 'relative', overflow: 'hidden' }}><ProductImage p={p} size={160} className="fill" /></div>
        <div className="stack" style={{ gap: 4 }}><b className="text-body-sm" style={{ fontSize: 15 }}>{p.name}</b><span className="tnum" style={{ font: '600 16px var(--font-sans)' }}>{fmt(priceOf(p))}</span><Rating value={p.rating} reviews={p.reviews} /></div>
      </div>
      <div className="row g3"><span className="muted text-caption">Match</span><div className="match"><i style={{ width: match + '%' }} /></div><b className="text-caption">{match}%</b></div>
      <div className="ai-panel text-body-sm" style={{ padding: 10 }}>{reason}</div>
      <div className="row between g2">
        <Button size="sm" onClick={onAdd} disabled={added} icon={added ? 'check' : undefined}>{added ? 'Added' : 'Add to cart'}</Button>
        <Checkbox label="Compare" checked={compared} onChange={onCompare} />
      </div>
    </div>
  );
}

export function InsightPanel({ title = 'Product insights', bullets, source }) {
  const [fb, setFb] = useState(null);
  return (
    <div className="ai-panel stack g3">
      <div className="row g2"><AITag /><b>{title}</b></div>
      <ul className="stack g2 text-body-sm" style={{ margin: 0, paddingLeft: 20 }}>{bullets.map((b) => <li key={b}>{b}</li>)}</ul>
      <span className="muted text-caption">{source}</span>
      <div className="row g2">
        <Button variant="secondary" size="sm" aria-pressed={fb === 'up'} icon="thumbUp" className={fb === 'up' ? 'on' : ''} onClick={() => setFb(fb === 'up' ? null : 'up')} style={fb === 'up' ? { borderColor: 'var(--color-accent)', color: 'var(--color-accent-hover)' } : {}}>Helpful</Button>
        <Button variant="secondary" size="sm" aria-pressed={fb === 'down'} icon="thumbDown" onClick={() => setFb(fb === 'down' ? null : 'down')} style={fb === 'down' ? { borderColor: 'var(--color-accent)', color: 'var(--color-accent-hover)' } : {}}>Not helpful</Button>
      </div>
      {fb && <span className="text-caption" role="status">{fb === 'up' ? 'Thanks, we will show more like this.' : 'Thanks, we will improve this.'}</span>}
    </div>
  );
}

export function ProductComparison({ items, pickId, verdict }) {
  const rows = [['Price', (p) => fmt(priceOf(p)).replace('.00', '')], ['Material', (p) => p.material], ['Rating', (p) => p.rating], ['Delivery', (p) => p.delivery]];
  return (
    <div className="stack g3">
      <div className="table-wrap"><table className="compare">
        <thead><tr><th />{items.map((p) => <th key={p.id} className={p.id === pickId ? 'pick' : ''}>{p.name} {p.id === pickId && <AITag />}</th>)}</tr></thead>
        <tbody>{rows.map(([l, f]) => <tr key={l}><td>{l}</td>{items.map((p) => <td key={p.id} className={p.id === pickId ? 'pick' : ''}>{f(p)}</td>)}</tr>)}</tbody>
      </table></div>
      {verdict && <p className="text-body-sm" style={{ margin: 0 }}><b>The AI verdict:</b> {verdict} <span className="muted">Sample text.</span></p>}
    </div>
  );
}

// Fake "AI" generator used by the chat/mood/mission pages. No model is called.
export function useStepper(steps, running, ms = 900, onDone) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!running) { setI(0); return; }
    if (i >= steps) { onDone?.(); return; }
    const t = setTimeout(() => setI(i + 1), ms);
    return () => clearTimeout(t);
  }, [running, i]);
  return i;
}
