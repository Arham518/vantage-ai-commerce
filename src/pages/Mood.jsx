import { useState, useMemo } from 'react';
import { PageTitle, Badge, AITag, Icon, Button, Input } from '../components/ui.jsx';
import { ProductCard } from '../components/shop.jsx';
import { products, moods } from '../data/products.js';

const palettes = { calm: ['#EDEDE8', '#D9C9A8', '#C6C6BE'], focus: ['#DEDED7', '#5C5E62', '#2D5BFF'], cosy: ['#E4DCC8', '#B8875A', '#8A8A5A'], natural: ['#D9C9A8', '#8A8A5A', '#B8A06A'], classic: ['#15171A', '#8A8A83', '#EDEDE8'] };
const words = { calm: ['calm', 'quiet', 'minimal', 'soft'], focus: ['focus', 'work', 'study', 'desk'], cosy: ['cosy', 'cozy', 'warm', 'evening'], natural: ['earthy', 'natural', 'linen', 'green'], classic: ['classic', 'sharp', 'smart', 'leather'] };

export default function Mood() {
  const [mood, setMood] = useState('calm');
  const [text, setText] = useState('');
  const [energy, setEnergy] = useState(40);
  const apply = (e) => {
    e.preventDefault(); const t = text.toLowerCase();
    const hit = Object.keys(words).find((k) => words[k].some((w) => t.includes(w)));
    if (hit) setMood(hit);
  };
  const list = useMemo(() => products.filter((p) => p.mood.includes(mood) && p.stock > 0), [mood]);
  const m = moods.find((x) => x.id === mood);
  return (
    <div className="container" style={{ paddingBottom: 32 }}>
      <PageTitle eyebrow="Mood to product" title="Shop by how it feels" sub="Choose a mood or describe one. Moods map to catalog tags and filter the products below.">
        <Badge kind="warning">Mock mapping, no model</Badge>
      </PageTitle>
      <div className="grid" id="md" style={{ gridTemplateColumns: '340px minmax(0,1fr)', alignItems: 'start', marginTop: 24 }}>
        <div className="stack g4" style={{ position: 'sticky', top: 80 }}>
          <div className="card stack g4"><b>Pick a mood</b><div className="row wrap g2">{moods.map((x) => <button key={x.id} className={`chip ${x.id === mood ? 'on' : ''}`} aria-pressed={x.id === mood} onClick={() => setMood(x.id)}>{x.label}</button>)}</div>
            <form onSubmit={apply} className="stack g3"><Input label="Or describe it" placeholder="e.g. a warm evening at home" value={text} onChange={(e) => setText(e.target.value)} /><Button variant="secondary" size="sm" icon="sparkle">Find my mood</Button></form>
            <div className="stack g2"><label className="label" htmlFor="en">Energy: {energy < 34 ? 'Quiet' : energy < 67 ? 'Balanced' : 'Lively'}</label><input id="en" type="range" min="0" max="100" value={energy} onChange={(e) => setEnergy(+e.target.value)} style={{ accentColor: 'var(--color-accent)' }} /></div></div>
          <div className="ai-panel stack g3"><div className="row g2"><AITag /><b>{m.label}</b></div><div className="row g2">{palettes[mood].map((c) => <span key={c} style={{ flex: 1, height: 48, borderRadius: 10, background: c }} title={c} />)}</div><span className="text-body-sm">Palette and tags used for this mood. Sample text, not generated.</span></div>
        </div>
        <div className="stack g4"><div className="row between"><h2 className="text-h3">{m.label} edit</h2><span className="muted text-body-sm">{list.length} products</span></div>
          {list.length ? <div className="grid grid-3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div> : <div className="empty card"><b>No products for this mood yet</b></div>}</div>
      </div>
      <style>{`@media(max-width:1023px){#md{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
