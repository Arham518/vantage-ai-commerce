import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { byId, products, fmt, priceOf } from '../data/products.js';
import { ProductImage, ProductViewer } from '../components/ProductImage.jsx';
import { ProductGallery, ProductCard, StockBadge, WishlistButton } from '../components/shop.jsx';
import { Rating, Price, Button, Tabs, Icon, Badge, SampleTag } from '../components/ui.jsx';
import { InsightPanel, ProductComparison } from '../components/ai.jsx';
import { useStore } from '../context/Store.jsx';

const TONES = { Sand: '#D9C9A8', Olive: '#8A8A5A', Navy: '#2E3A59', Brass: '#B8A06A', Steel: '#C6C6BE', White: '#F2F2EE', Grey: '#9A9A93', Black: '#15171A', Oak: '#C9A978', Walnut: '#6B4A32', Oat: '#E4DCC8', Charcoal: '#3A3A36', Silver: '#C6C6BE', Tan: '#B8875A', Cream: '#F0E8D8' };
function Options({ p, color, setColor, size, setSize, err }) {
  return (
    <>
      {p.colors.length > 0 && <div className="stack g2"><b className="text-body-sm">Colour: <span className="muted" style={{ fontWeight: 400 }}>{color}</span></b>
        <div className="row g3">{p.colors.map((c, i) => <button key={c} aria-label={c} aria-pressed={color === c} title={c} className={`swatch ${color === c ? 'on' : ''}`} style={{ background: TONES[c] || '#C6C6BE' }} onClick={() => setColor(c)} />)}</div></div>}
      {p.sizes.length > 0 && <div className="stack g2"><b className="text-body-sm">Size</b>
        <div className="row wrap g2">{p.sizes.map((s) => <button key={s} className={`chip ${size === s ? 'on' : ''}`} aria-pressed={size === s} onClick={() => setSize(s)} style={{ minWidth: 48, justifyContent: 'center' }}>{s}</button>)}</div>
        {err && <span className="err-text" role="alert">{err}</span>}</div>}
    </>
  );
}
function useOptions(p) {
  const [color, setColor] = useState(p.colors[0]);
  const [size, setSize] = useState('');
  const [err, setErr] = useState('');
  const { addToCart } = useStore();
  const add = (cb) => {
    if (p.sizes.length && !size) return setErr('Choose a size to continue.');
    setErr(''); addToCart({ id: p.id, color, size }); cb?.();
  };
  return { color, setColor, size, setSize, err, add };
}

export function ProductQuickView({ p, onClose }) {
  const o = useOptions(p);
  return (
    <>
      <div className="drawer-bg" onClick={onClose} />
      <div className="modal" role="dialog" aria-label={`Quick view: ${p.name}`}>
        <div className="row between" style={{ marginBottom: 12 }}><span className="text-overline">Quick view</span><button className="icon-btn" aria-label="Close" onClick={onClose}><Icon n="x" s={22} /></button></div>
        <div className="grid grid-2" style={{ gap: 24 }}>
          <div style={{ aspectRatio: '1', background: 'var(--img-1)', borderRadius: 16, position: 'relative', overflow: 'hidden' }}><ProductImage p={p} className="fill" /></div>
          <div className="stack g4"><h3 className="text-h3">{p.name}</h3><Rating value={p.rating} reviews={p.reviews} /><Price p={p} /><p className="muted text-body-sm" style={{ margin: 0 }}>{p.blurb}</p>
            <Options p={p} {...o} /><div className="row wrap g3"><Button disabled={p.stock === 0} onClick={() => o.add(onClose)}>Add to cart</Button><Link to={`/product/${p.id}`} className="btn btn-secondary" onClick={onClose}>Full details</Link></div></div>
        </div>
      </div>
    </>
  );
}

export default function Product() {
  const { id } = useParams();
  const p = byId(id);
  if (!p) return <div className="container"><div className="empty"><h1 className="text-h2">Product not found</h1><Link className="btn btn-primary" to="/shop">Back to shop</Link></div></div>;
  return <ProductView key={p.id} p={p} />;
}

function ProductView({ p }) {
  const [tab, setTab] = useState('details');
  const [myRating, setMyRating] = useState(0);
  const [qty, setQty] = useState(1);
  const { dispatch, addToCart } = useStore();
  const o = useOptions(p);
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).concat(products.filter((x) => x.category !== p.category)).slice(0, 4);
  const compare = [p, ...products.filter((x) => x.category === p.category && x.id !== p.id)].slice(0, 3);
  const out = p.stock === 0;
  return (
    <div className="container">
      <nav className="row wrap g2 text-body-sm muted" aria-label="Breadcrumb" style={{ padding: '24px 0 8px' }}><Link to="/">Home</Link>/<Link to={`/shop?cat=${p.category}`}>{p.category}</Link>/<span style={{ color: 'var(--color-text-primary)' }}>{p.name}</span></nav>
      <div className="grid grid-2" style={{ gap: 48, alignItems: 'start', padding: '16px 0 32px' }}>
        <ProductGallery p={p} />
        <div className="stack g6">
          <div className="stack g3">
            <h1 className="text-h2">{p.name}</h1>
            <Rating value={p.rating} reviews={p.reviews} />
            <Price p={p} />
            <div className="row g3"><StockBadge p={p} />{p.free && <span className="muted text-body-sm"><Icon n="truck" s={16} style={{ display: 'inline', verticalAlign: -3 }} /> Free delivery</span>}</div>
          </div>
          <p className="text-body-lg muted" style={{ margin: 0, maxWidth: 640 }}>{p.blurb} Ships in 2 to 3 working days.</p>
          <Options p={p} {...o} />
          <div className="row wrap g3">
            <div className="qty"><button aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty(qty - 1)}><Icon n="minus" s={16} /></button><span>{qty}</span><button aria-label="Increase quantity" disabled={qty >= p.stock} onClick={() => setQty(qty + 1)}><Icon n="plus" s={16} /></button></div>
            <Button disabled={out} style={{ flex: '1 1 200px' }} onClick={() => { if (p.sizes.length && !o.size) return o.add(); for (let k = 0; k < 1; k++) addToCart({ id: p.id, color: o.color, size: o.size, qty }); }}>{out ? 'Out of stock' : 'Add to cart'}</Button>
            <WishlistButton id={p.id} />
          </div>
          <InsightPanel bullets={['Reviewers say it runs half a size large.', 'Fabric holds shape after 20 washes (based on 41 reviews).', 'Often bought with the Linen trousers.']} source="Based on: 128 reviews, product specs. Sample text, not generated." />
        </div>
      </div>

      <section className="stack g6" style={{ paddingBottom: 32 }}>
        <Tabs value={tab} onChange={setTab} tabs={[{ id: 'details', label: 'Details' }, { id: '3d', label: '3D viewer' }, { id: 'compare', label: 'Compare' }, { id: 'reviews', label: `Reviews (${p.reviews})` }]} />
        {tab === 'details' && <div className="grid grid-2"><div className="card stack g3"><b>Specifications</b>{[['Material', p.material], ['Delivery', p.delivery], ['SKU', 'LNN-' + p.id.toUpperCase() + '-M']].map(([k, v]) => <div key={k} className="row between text-body-sm"><span className="muted">{k}</span><span className={k === 'SKU' ? 'mono' : ''}>{v}</span></div>)}</div>
          <div className="card stack g3"><b>Delivery and returns</b><p className="text-body-sm muted" style={{ margin: 0 }}>Free delivery on orders over $75. Free 30-day returns on unworn items.</p></div></div>}
        {tab === '3d' && <div className="viewer-tab"><ProductViewer p={p} /><span className="pill" style={{ right: 12, bottom: 12 }}>Drag to rotate, pinch or scroll to zoom</span></div>}
        {tab === 'compare' && <ProductComparison items={compare} pickId={compare[0].id} verdict={`${compare[0].name} is the best match for your style and budget.`} />}
        {tab === 'reviews' && <div className="grid grid-2"><div className="card stack g3"><b>Rate this product</b><Rating mode="input" value={myRating} onChange={setMyRating} />{myRating > 0 && <span className="text-body-sm" role="status">Thanks, you rated {myRating} out of 5.</span>}</div><div className="card stack g3"><div className="row between"><b>Ayesha K.</b><SampleTag /></div><Rating value={5} /><p className="text-body-sm" style={{ margin: 0 }}>Great quality. Runs half a size large, so I sized down.</p></div></div>}
      </section>

      <section className="section" style={{ paddingTop: 16 }}><h2 className="text-h3">You may also like</h2><div className="grid grid-4">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div></section>

      <div className="sticky-cta"><div className="stack grow"><b className="tnum">{fmt(priceOf(p))}</b><span className="muted text-caption">{p.name}</span></div><Button disabled={out} onClick={() => o.add()}>Add to cart</Button></div>
    </div>
  );
}
