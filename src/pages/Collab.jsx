import { useState } from 'react';
import { PageTitle, Badge, Button, Input, Icon } from '../components/ui.jsx';
import { products, fmt, priceOf } from '../data/products.js';
import { ProductImage } from '../components/ProductImage.jsx';
import { useStore } from '../context/Store.jsx';

const people = [{ n: 'Ayesha', c: '#2D5BFF' }, { n: 'Bilal', c: '#B85200' }, { n: 'Sara', c: '#0B7A7A' }];
const seed = [['p2', { Ayesha: 1, Bilal: 1 }], ['p6', { Sara: 1 }], ['p5', {}]];

export default function Collab() {
  const { addToCart } = useStore();
  const [room] = useState('Home office room');
  const [items, setItems] = useState(seed.map(([id, v]) => ({ id, v })));
  const [me, setMe] = useState('Ayesha');
  const [comments, setComments] = useState([{ who: 'Bilal', t: 'The brass lamp matches the oak desk.', when: '4 min ago' }, { who: 'Sara', t: 'Chair is only 2 left, decide soon.', when: '2 min ago' }]);
  const [text, setText] = useState('');
  const [adding, setAdding] = useState('');
  const toggle = (id) => setItems(items.map((it) => (it.id === id ? { ...it, v: { ...it.v, [me]: it.v[me] ? 0 : 1 } } : it)));
  const post = (e) => { e.preventDefault(); if (!text.trim()) return; setComments([...comments, { who: me, t: text.trim(), when: 'now' }]); setText(''); };
  const votes = (it) => Object.values(it.v).reduce((a, b) => a + b, 0);
  const ranked = [...items].sort((a, b) => votes(b) - votes(a));
  const copy = () => { navigator.clipboard?.writeText(location.origin + '/collab'); setCopied(true); setTimeout(() => setCopied(false), 1800); };
  const [copied, setCopied] = useState(false);
  const rest = products.filter((p) => !items.some((i) => i.id === p.id) && p.stock > 0);
  return (
    <div className="container" style={{ paddingBottom: 32 }}>
      <PageTitle eyebrow="Collaborative shopping" title={room} sub="Add items, vote and comment together. Everything runs locally on this page.">
        <Badge kind="warning">Simulated: no live sync</Badge>
      </PageTitle>
      <div className="row wrap g4" style={{ margin: '16px 0 24px' }}>
        <div className="row g2">{people.map((p) => <button key={p.n} onClick={() => setMe(p.n)} aria-pressed={me === p.n} className="row g2 chip" style={me === p.n ? { background: 'var(--color-accent-tint)', borderColor: 'var(--color-accent)' } : {}}><span className="avatar" style={{ width: 24, height: 24, background: p.c, color: '#fff', fontSize: 10 }}>{p.n.slice(0, 2).toUpperCase()}</span>{p.n}{me === p.n && <span className="muted text-caption">(you)</span>}</button>)}</div>
        <Button variant="secondary" size="sm" icon="link" onClick={copy}>{copied ? 'Link copied' : 'Copy invite link'}</Button>
      </div>
      <div className="grid" id="cb" style={{ gridTemplateColumns: 'minmax(0,1fr) 340px', alignItems: 'start' }}>
        <div className="stack g3">
          {ranked.map((it, rank) => { const p = products.find((x) => x.id === it.id); return (
            <div key={it.id} className="cartitem"><div className="ph"><ProductImage p={p} size={160} className="fill" /></div><div className="stack grow" style={{ gap: 4 }}><div className="row g2"><b className="text-body-sm">{p.name}</b>{rank === 0 && votes(it) > 0 && <Badge kind="success">Top pick</Badge>}</div><span className="tnum muted text-caption">{fmt(priceOf(p))}</span>
              <div className="row g1" style={{ gap: 4 }}>{people.filter((x) => it.v[x.n]).map((x) => <span key={x.n} className="avatar" style={{ width: 22, height: 22, background: x.c, color: '#fff', fontSize: 9 }} title={x.n}>{x.n.slice(0, 2).toUpperCase()}</span>)}</div></div>
              <button className={`vote ${it.v[me] ? 'on' : ''}`} aria-pressed={!!it.v[me]} onClick={() => toggle(it.id)}><Icon n="thumbUp" s={16} />{votes(it)}</button>
              <Button size="sm" variant="secondary" onClick={() => addToCart({ id: p.id, color: p.colors[0], size: p.sizes[0] || '' })}>Add to cart</Button>
              <button className="icon-btn" aria-label="Remove from room" style={{ width: 36, height: 36 }} onClick={() => setItems(items.filter((x) => x.id !== it.id))}><Icon n="x" s={18} c="var(--color-text-muted)" /></button></div>); })}
          {rest.length > 0 && <div className="row g2 wrap"><select aria-label="Add a product" value={adding} onChange={(e) => setAdding(e.target.value)} className="input" style={{ maxWidth: 320, padding: '0 10px' }}><option value="">Add a product to the room</option>{rest.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select><Button variant="secondary" disabled={!adding} onClick={() => { setItems([...items, { id: adding, v: {} }]); setAdding(''); }}>Add</Button></div>}
        </div>
        <div className="card stack g4" style={{ position: 'sticky', top: 80 }}><b>Comments</b>
          <div className="stack g3" style={{ maxHeight: 320, overflow: 'auto' }}>{comments.map((c, i) => <div key={i} className="stack" style={{ gap: 2 }}><div className="row between"><b className="text-body-sm">{c.who}</b><span className="muted text-caption">{c.when}</span></div><span className="text-body-sm">{c.t}</span></div>)}</div>
          <form onSubmit={post} className="row g2"><div style={{ flex: 1 }}><Input aria-label="Comment" placeholder={`Comment as ${me}`} value={text} onChange={(e) => setText(e.target.value)} /></div><Button size="sm" style={{ height: 46 }}>Post</Button></form></div>
      </div>
      <style>{`@media(max-width:1023px){#cb{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
