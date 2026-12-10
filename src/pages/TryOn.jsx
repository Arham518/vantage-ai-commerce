import { useState } from 'react';
import { PageTitle, Upload, Badge, Button, Icon, AITag } from '../components/ui.jsx';
import { ProcessingIndicator, useStepper } from '../components/ai.jsx';
import { products, fmt, priceOf } from '../data/products.js';
import { ProductImage } from '../components/ProductImage.jsx';
import { useStore } from '../context/Store.jsx';

const wearable = products.filter((p) => ['men', 'women', 'accessories'].includes(p.category) && p.stock > 0);
const STEPS = ['Reading your photo', 'Fitting the garment', 'Rendering a preview'];
const tones = { Sand: '#D9C9A8', Olive: '#8A8A5A', Navy: '#2E3A59', Oat: '#E4DCC8', Charcoal: '#3A3A36', White: '#F2F2EE', Tan: '#B8875A', Black: '#15171A' };

export default function TryOn() {
  const { addToCart } = useStore();
  const [pid, setPid] = useState(wearable[0].id);
  const [color, setColor] = useState(wearable[0].colors[0]);
  const [photo, setPhoto] = useState(null);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [size, setSize] = useState('M');
  const p = wearable.find((x) => x.id === pid);
  const step = useStepper(STEPS.length, running, 700, () => { setRunning(false); setDone(true); });
  const choose = (x) => { setPid(x.id); setColor(x.colors[0]); setDone(false); };
  return (
    <div className="container" style={{ paddingBottom: 32 }}>
      <PageTitle eyebrow="Virtual try-on" title="Try it before you buy it" sub="Pick a piece and a colour, add your photo, and preview the look.">
        <Badge kind="warning">Placeholder: image generation is a later feature</Badge>
      </PageTitle>
      <div className="grid" id="to" style={{ gridTemplateColumns: '300px minmax(0,1fr) 340px', alignItems: 'start', marginTop: 24 }}>
        <div className="card stack g3"><b>1. Choose a piece</b>
          {wearable.map((x) => <button key={x.id} className="row g3" onClick={() => choose(x)} style={{ border: `1.5px solid ${x.id === pid ? 'var(--color-accent)' : 'var(--color-border-default)'}`, background: x.id === pid ? 'var(--color-accent-tint)' : '#fff', borderRadius: 12, padding: 10, textAlign: 'left' }}>
            <span style={{ width: 44, height: 44, borderRadius: 8, background: 'var(--img-2)', flex: 'none', position: 'relative', overflow: 'hidden' }}><ProductImage p={x} size={120} className="fill" /></span><span className="stack"><b className="text-body-sm">{x.name.split(',')[0]}</b><span className="muted text-caption tnum">{fmt(priceOf(x))}</span></span></button>)}</div>
        <div className="stack g4">
          <div className="card stack g3"><b>2. Your photo</b><Upload label="Drag a full-length photo or choose a file" onDone={(f) => { setPhoto(URL.createObjectURL(f)); setDone(false); }} /></div>
          <div className="card stack g4" style={{ alignItems: 'center' }}>
            <div style={{ width: 'min(320px,100%)', aspectRatio: '3/4', borderRadius: 16, background: 'var(--img-1)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {photo ? <img src={photo} alt="Your photo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Icon n="user" s={96} c="#C6C6BE" w={1} />}
              {done && <div style={{ position: 'absolute', left: '22%', right: '22%', top: '30%', height: '32%', background: tones[color] || '#D9C9A8', opacity: .78, borderRadius: '20px 20px 8px 8px', mixBlendMode: 'multiply' }} aria-label="Garment preview overlay" />}
              {running && <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}><ProcessingIndicator steps={STEPS} active={step} /></div>}
              {done && <span className="pill" style={{ left: 12, top: 12 }}><AITag /> Preview</span>}
            </div>
            <Button disabled={running} onClick={() => { setDone(false); setRunning(true); }}>{done ? 'Try again' : 'Generate preview'}</Button>
            {done && <span className="muted text-caption">Illustrative overlay only. Real garment fitting needs an image model.</span>}
          </div>
        </div>
        <div className="card stack g4"><b>3. Options</b><h3 className="text-h4">{p.name}</h3>
          <div className="stack g2"><span className="text-body-sm" style={{ fontWeight: 600 }}>Colour</span><div className="row g3">{p.colors.map((c) => <button key={c} aria-label={c} aria-pressed={c === color} className={`swatch ${c === color ? 'on' : ''}`} style={{ background: tones[c] || '#C6C6BE' }} onClick={() => { setColor(c); }} />)}</div></div>
          {p.sizes.length > 0 && <div className="stack g2"><span className="text-body-sm" style={{ fontWeight: 600 }}>Size</span><div className="row wrap g2">{p.sizes.map((s) => <button key={s} className={`chip ${s === size ? 'on' : ''}`} onClick={() => setSize(s)}>{s}</button>)}</div></div>}
          <Button disabled={!done} onClick={() => addToCart({ id: p.id, color, size: p.sizes.length ? size : '' })}>Add to cart</Button>
        </div>
      </div>
      <style>{`@media(max-width:1179px){#to{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
