import { useMemo, useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { products, categories, priceOf, fmt } from '../data/products.js';
import { ProductCard, ProductCardSkeleton } from '../components/shop.jsx';
import { Select, Checkbox, RangeSlider, Button, Icon, PageTitle, Radio } from '../components/ui.jsx';
import { useStore } from '../context/Store.jsx';
import { ProductQuickView } from './Product.jsx';

function Filters({ f, set, onReset }) {
  return (
    <div className="stack g6">
      <div className="stack g3">
        <b>Category</b>
        <Radio name="cat" label="All" checked={!f.cat} onChange={() => set({ cat: '' })} />
        {[{ id: 'new', name: 'New in' }, ...categories, { id: 'sale', name: 'Sale' }].map((c) => <Radio key={c.id} name="cat" label={c.name} checked={f.cat === c.id} onChange={() => set({ cat: c.id })} />)}
      </div>
      <RangeSlider label="Price range" min={0} max={400} value={f.price} onChange={(price) => set({ price })} />
      <div className="stack g3">
        <b>Availability</b>
        <Checkbox label="In stock only" checked={f.stock} onChange={(e) => set({ stock: e.target.checked })} />
        <Checkbox label="Free delivery" checked={f.free} onChange={(e) => set({ free: e.target.checked })} />
        <Checkbox label="On sale" checked={f.onSale} onChange={(e) => set({ onSale: e.target.checked })} />
      </div>
      <div className="stack g3"><b>Rating</b>
        {[0, 4, 4.5].map((r) => <Radio key={r} name="rating" label={r ? `${r}+ stars` : 'Any rating'} checked={f.rating === r} onChange={() => set({ rating: r })} />)}
      </div>
      <Button variant="secondary" onClick={onReset}>Reset filters</Button>
    </div>
  );
}

export default function Shop() {
  const [sp, setSp] = useSearchParams();
  const q = sp.get('q') || '';
  const init = { cat: sp.get('cat') || '', price: [0, 400], stock: false, free: false, onSale: false, rating: 0 };
  const [f, setF] = useState(init);
  const [sort, setSort] = useState('featured');
  const [panel, setPanel] = useState(false);
  const [loading, setLoading] = useState(true);
  const [qv, setQv] = useState(null);
  const [shown, setShown] = useState(8);
  useEffect(() => { setF((x) => ({ ...x, cat: sp.get('cat') || '' })); }, [sp.get('cat')]);
  useEffect(() => { setLoading(true); const t = setTimeout(() => setLoading(false), 350); return () => clearTimeout(t); }, [f, sort, q]);
  const set = (patch) => { setF((x) => ({ ...x, ...patch })); if ('cat' in patch) { const n = new URLSearchParams(sp); patch.cat ? n.set('cat', patch.cat) : n.delete('cat'); setSp(n, { replace: true }); } };
  const reset = () => { setF({ ...init, cat: '' }); setSp({}); };
  const list = useMemo(() => {
    let l = products.filter((p) => {
      if (f.cat === 'sale' ? !p.sale : f.cat === 'new' ? !['p1', 'p6', 'p9', 'p12', 'p8'].includes(p.id) : f.cat && p.category !== f.cat) return false;
      if (q && !(p.name + p.material + p.category + p.mood.join(' ')).toLowerCase().includes(q.toLowerCase())) return false;
      if (priceOf(p) < f.price[0] || priceOf(p) > f.price[1]) return false;
      if (f.stock && p.stock === 0) return false;
      if (f.free && !p.free) return false;
      if (f.onSale && !p.sale) return false;
      if (f.rating && p.rating < f.rating) return false;
      return true;
    });
    const s = { 'low': (a, b) => priceOf(a) - priceOf(b), 'high': (a, b) => priceOf(b) - priceOf(a), 'rated': (a, b) => b.rating - a.rating }[sort];
    return s ? [...l].sort(s) : l;
  }, [f, sort, q]);
  const title = q ? `Results for "${q}"` : f.cat ? ({ new: 'New in', sale: 'Sale' }[f.cat] || categories.find((c) => c.id === f.cat)?.name) : 'All products';
  return (
    <div className="container">
      <PageTitle eyebrow="Product discovery" title={title} sub={`${list.length} products. Filters update the list instantly.`} />
      <div className="row between wrap g3" style={{ margin: '16px 0 24px' }}>
        <Button variant="secondary" className="filters-btn" icon="filter" onClick={() => setPanel(true)}>Filters</Button>
        <div style={{ width: 260, marginLeft: 'auto' }}>
          <Select value={sort} onChange={setSort} prefix="Sort by: " options={[{ value: 'featured', label: 'Featured' }, { value: 'low', label: 'Price: low to high' }, { value: 'high', label: 'Price: high to low' }, { value: 'rated', label: 'Best rated' }]} />
        </div>
      </div>
      <div className="shop-layout">
        <aside className="filters-side card" style={{ position: 'sticky', top: 80 }}><Filters f={f} set={set} onReset={reset} /></aside>
        <div className="stack g6">
          {loading ? <div className="grid grid-3">{Array.from({ length: 6 }, (_, i) => <ProductCardSkeleton key={i} />)}</div>
            : list.length === 0 ? <div className="empty card"><Icon n="search" s={32} c="var(--color-text-muted)" /><b className="text-h4">No products match</b><span className="muted">Try removing a filter or ask the AI assistant.</span><div className="row g3"><Button variant="secondary" onClick={reset}>Reset filters</Button><Link to={`/ai?q=${encodeURIComponent(q)}`} className="btn btn-primary">Ask AI</Link></div></div>
              : <><div className="grid grid-3">{list.slice(0, shown).map((p) => <ProductCard key={p.id} p={p} onQuickView={setQv} />)}</div>
                {shown < list.length && <Button variant="secondary" style={{ alignSelf: 'center' }} onClick={() => setShown(shown + 4)}>Load more</Button>}</>}
        </div>
      </div>
      {panel && <><div className="drawer-bg" onClick={() => setPanel(false)} /><div className="slideover"><div className="row between" style={{ marginBottom: 16 }}><b className="text-h4">Filters</b><button className="icon-btn" aria-label="Close filters" onClick={() => setPanel(false)}><Icon n="x" s={22} /></button></div><Filters f={f} set={set} onReset={reset} /><Button block style={{ marginTop: 20 }} onClick={() => setPanel(false)}>Show {list.length} results</Button></div></>}
      {qv && <ProductQuickView p={qv} onClose={() => setQv(null)} />}
    </div>
  );
}
