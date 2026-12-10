import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon, Rating, Price, Badge, Button } from './ui.jsx';
import { useStore } from '../context/Store.jsx';
import { fmt, priceOf, products } from '../data/products.js';
import { ProductImage, ProductViewer } from './ProductImage.jsx';
import { VIEWS } from '../3d/views.js';

export function WishlistButton({ id, className = '' }) {
  const { wish, dispatch, toast } = useStore();
  const on = wish.includes(id);
  return (
    <button type="button" className={`icon-btn sm wish ${on ? 'on' : ''} ${className}`} aria-pressed={on} aria-label={on ? 'Remove from wishlist' : 'Add to wishlist'}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); dispatch({ type: 'wish', id }); toast('info', on ? 'Removed from wishlist' : 'Saved to wishlist'); }}>
      <Icon n="heart" s={20} />
    </button>
  );
}

export function StockBadge({ p }) {
  if (p.stock === 0) return <Badge kind="danger">Out of stock</Badge>;
  if (p.stock <= 3) return <Badge kind="warning">Only {p.stock} left</Badge>;
  return <Badge kind="success">In stock</Badge>;
}

export function ProductCard({ p, onQuickView }) {
  return (
    <article className={`pcard ${p.stock === 0 ? 'oos' : ''}`}>
      <Link to={`/product/${p.id}`} className="img" aria-label={p.name}>
        <ProductImage p={p} className="fill" />
        {p.sale ? <span className="sale-tag badge accent">-{Math.round((1 - p.sale / p.price) * 100)}%</span> : <span />}
        <WishlistButton id={p.id} />
        {onQuickView && <button type="button" className="qv" onClick={(e) => { e.preventDefault(); onQuickView(p); }}>Quick view</button>}
      </Link>
      <div className="body">
        <Link to={`/product/${p.id}`} className="name">{p.name}</Link>
        <Rating value={p.rating} reviews={p.reviews} />
        <div className="row" style={{ gap: 8, alignItems: 'baseline' }}>
          <span className="tnum" style={{ font: '600 18px var(--font-sans)' }}>{fmt(priceOf(p)).replace('.00', '')}</span>
          {p.sale && <span className="muted tnum" style={{ textDecoration: 'line-through', font: '400 13px var(--font-sans)' }}>{fmt(p.price).replace('.00', '')}</span>}
        </div>
        <div><StockBadge p={p} /></div>
      </div>
    </article>
  );
}
export const ProductCardSkeleton = () => (
  <div className="pcard"><div className="skel" style={{ height: 220, borderRadius: 0 }} /><div className="body" style={{ gap: 10 }}>
    <div className="skel" style={{ height: 14, width: '80%' }} /><div className="skel" style={{ height: 12, width: '50%' }} /><div className="skel" style={{ height: 18, width: '35%' }} /></div></div>
);

export function CategoryCard({ c }) {
  return (
    <Link to={`/shop?cat=${c.id}`} className="cat">
      <span className="stack"><b className="text-h4" style={{ fontSize: 18, lineHeight: '24px' }}>{c.name}</b><span style={{ font: '400 13px var(--font-sans)', color: 'var(--color-text-secondary)' }}>{c.count} products</span></span>
      <span className="arrow"><Icon n="chevron" s={18} style={{ transform: 'rotate(-90deg)' }} /></span>
    </Link>
  );
}

export function ProductGallery({ p }) {
  const prod = p || products[0];
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const count = VIEWS.length;
  const go = (d) => setI((i + d + count) % count);
  return (
    <div className="gallery">
      <div className="thumbs" role="tablist" aria-label="Product views">
        {VIEWS.map((v, k) => <button key={k} role="tab" aria-selected={k === i} aria-label={`${v.name} view`} className={`thumb ${k === i ? 'on' : ''}`} onClick={() => setI(k)}><ProductImage p={prod} view={k} size={160} className="fill" /></button>)}
      </div>
      <div className="main">
        <ProductViewer p={prod} view={i} zoomed={zoom} />
        <button className="icon-btn sm" aria-label={zoom ? 'Zoom out' : 'Zoom in'} style={{ position: 'absolute', right: 12, top: 12 }} onClick={() => setZoom(!zoom)}><Icon n="search" s={18} /></button>
        <button className="icon-btn sm hide-mobile" aria-label="Previous view" style={{ position: 'absolute', left: 12, top: '50%' }} onClick={() => go(-1)}><Icon n="chevron" s={18} style={{ transform: 'rotate(90deg)' }} /></button>
        <button className="icon-btn sm hide-mobile" aria-label="Next view" style={{ position: 'absolute', right: 12, top: '50%' }} onClick={() => go(1)}><Icon n="chevron" s={18} style={{ transform: 'rotate(-90deg)' }} /></button>
        <span className="pill" style={{ right: 12, bottom: 12 }}>3D · drag to rotate, pinch or scroll to zoom</span>
      </div>
    </div>
  );
}

export function CartItem({ line, index }) {
  const { dispatch } = useStore();
  const { p } = line;
  const out = p.stock === 0;
  const low = !out && p.stock <= 3;
  return (
    <div className="cartitem">
      <Link to={`/product/${p.id}`} className="ph" aria-label={p.name}><ProductImage p={p} size={160} className="fill" /></Link>
      <div className="stack grow" style={{ gap: 4, flexBasis: 160 }}>
        <Link to={`/product/${p.id}`} style={{ font: '600 15px var(--font-sans)' }}>{p.name.split(',')[0]}</Link>
        <span className="muted" style={{ font: '400 13px var(--font-sans)' }}>{[line.color, line.size && `size ${line.size}`].filter(Boolean).join(', ')}</span>
        {low && <span className="note" style={{ background: 'var(--color-warning-bg)', color: 'var(--color-warning)' }}>Only {p.stock} left</span>}
        {out && <span className="note" style={{ background: 'var(--color-danger-bg)', color: 'var(--color-danger)' }}>No longer available</span>}
      </div>
      <div className="qty" aria-label="Quantity">
        <button aria-label="Decrease quantity" disabled={line.qty <= 1} onClick={() => dispatch({ type: 'qty', i: index, qty: line.qty - 1 })}><Icon n="minus" s={16} /></button>
        <span>{line.qty}</span>
        <button aria-label="Increase quantity" disabled={out || line.qty >= p.stock} onClick={() => dispatch({ type: 'qty', i: index, qty: line.qty + 1 })}><Icon n="plus" s={16} /></button>
      </div>
      <span className="tnum" style={{ font: '600 15px var(--font-sans)', minWidth: 72, textAlign: 'right' }}>{fmt(priceOf(p) * line.qty)}</span>
      <button className="icon-btn" aria-label="Remove" style={{ width: 36, height: 36 }} onClick={() => dispatch({ type: 'remove', i: index })}><Icon n="x" s={18} c="var(--color-text-muted)" /></button>
    </div>
  );
}
