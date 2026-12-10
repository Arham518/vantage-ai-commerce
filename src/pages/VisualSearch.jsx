import { useState, useMemo } from 'react';
import { PageTitle, Upload, Badge, Button, RangeSlider, Checkbox, AITag, Icon } from '../components/ui.jsx';
import { ProcessingIndicator, useStepper } from '../components/ai.jsx';
import { ProductCard } from '../components/shop.jsx';
import { products } from '../data/products.js';

const STEPS = ['Reading your photo', 'Detecting items and colours', 'Matching with the catalog'];
const samples = [{ id: 's1', label: 'Linen shirt look', tags: ['linen', 'sand'], cats: ['men', 'women'] }, { id: 's2', label: 'Desk lamp', tags: ['brass'], cats: ['lighting'] }, { id: 's3', label: 'Weekend bag', tags: ['canvas'], cats: ['accessories'] }];

export default function VisualSearch() {
  const [src, setSrc] = useState(null);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [price, setPrice] = useState([0, 400]);
  const [inStock, setInStock] = useState(true);
  const [seed, setSeed] = useState(0);
  const step = useStepper(STEPS.length, running, 800, () => { setRunning(false); setDone(true); });
  const start = (item) => { setSrc(item); setDone(false); setRunning(true); };
  const results = useMemo(() => {
    const cats = src?.cats || [];
    let l = products.filter((p) => (cats.length ? cats.includes(p.category) : true));
    if (src && !src.cats) l = [...products].sort((a, b) => ((a.id.charCodeAt(1) * 7 + seed) % 5) - ((b.id.charCodeAt(1) * 7 + seed) % 5));
    return l.filter((p) => (p.sale ?? p.price) >= price[0] && (p.sale ?? p.price) <= price[1] && (!inStock || p.stock > 0)).slice(0, 8).map((p, i) => ({ p, sim: Math.max(60, 96 - i * 5) }));
  }, [src, price, inStock, seed]);
  return (
    <div className="container" style={{ paddingBottom: 32 }}>
      <PageTitle eyebrow="Visual search" title="Search with a photo" sub="Upload a photo or pick a sample. Matches below are mock results from the local catalog.">
        <Badge kind="warning">Placeholder: no image model</Badge>
      </PageTitle>
      <div className="grid" id="vs" style={{ gridTemplateColumns: '360px minmax(0,1fr)', alignItems: 'start', marginTop: 24 }}>
        <div className="stack g4" style={{ position: 'sticky', top: 80 }}>
          <Upload label="Drag a photo here or choose a file" onDone={(f) => start({ name: f.name, url: URL.createObjectURL(f) })} />
          <div className="stack g2"><b className="text-body-sm">Or try a sample</b><div className="row wrap g2">{samples.map((s) => <button key={s.id} className="chip" onClick={() => start(s)}>{s.label}</button>)}</div></div>
          <div className="card stack g4"><b>Refine</b><RangeSlider label="Price range" min={0} max={400} value={price} onChange={setPrice} /><Checkbox label="In stock only" checked={inStock} onChange={(e) => setInStock(e.target.checked)} /></div>
        </div>
        <div className="stack g4">
          {!src && <div className="empty card"><Icon n="camera" s={36} c="var(--color-text-muted)" /><b className="text-h4">No photo yet</b><span className="muted">Upload an outfit, room or product to find similar items.</span></div>}
          {src && <div className="card row g4 wrap"><div style={{ width: 96, height: 96, borderRadius: 12, background: 'var(--img-2)', overflow: 'hidden', flex: 'none' }}>{src.url && <img src={src.url} alt="Your upload" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}</div>
            <div className="stack g2 grow"><div className="row g2"><AITag /><b>{src.label || src.name}</b></div>{running ? <ProcessingIndicator steps={STEPS} active={step} /> : <><span className="muted text-body-sm">Detected: {(src.tags || ['colour: neutral', 'style: casual']).join(', ')}. {results.length} similar items.</span><Button variant="secondary" size="sm" icon="refresh" style={{ alignSelf: 'flex-start' }} onClick={() => setSeed(seed + 1)}>Shuffle matches</Button></>}</div></div>}
          {done && (results.length ? <div className="grid grid-3">{results.map(({ p, sim }) => <div key={p.id} className="stack g2"><ProductCard p={p} /><div className="row g2"><span className="muted text-caption">Similarity</span><div className="match"><i style={{ width: sim + '%' }} /></div><b className="text-caption">{sim}%</b></div></div>)}</div> : <div className="empty card"><b className="text-h4">No close matches</b><span className="muted">Widen the price range.</span></div>)}
        </div>
      </div>
      <style>{`@media(max-width:1023px){#vs{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
