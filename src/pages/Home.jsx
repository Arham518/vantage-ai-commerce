import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Icon, AITag, Badge, SampleTag } from '../components/ui.jsx';
import { ProductCard, CategoryCard } from '../components/shop.jsx';
import { categories, products } from '../data/products.js';
import { useStore } from '../context/Store.jsx';

const features = [
  { to: '/ai', icon: 'sparkle', t: 'AI Shopping Studio', d: 'Describe what you need and get matches from the catalog.' },
  { to: '/visual-search', icon: 'camera', t: 'Visual search', d: 'Upload a photo and find similar products.' },
  { to: '/try-on', icon: 'hanger', t: 'Virtual try-on', d: 'See how pieces look on you.', tag: 'Placeholder' },
  { to: '/mood', icon: 'heart', t: 'Mood to product', d: 'Pick a mood, get a matching edit.' },
  { to: '/mission', icon: 'clock', t: 'Autonomous shopping', d: 'Set a goal and budget. Approve before paying.' },
  { to: '/collab', icon: 'users', t: 'Shop together', d: 'Rooms, votes and comments with friends.' },
];

export default function Home() {
  const { user, wish } = useStore();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const picks = products.filter((p) => p.stock > 0).slice(0, 4);
  return (
    <div className="container">
      <section className="hero">
        <div className="stack g6">
          <span className="text-overline">{user ? `Welcome back, ${user.name}` : 'AI-native commerce'}</span>
          <h1 className="text-display">Shop with intent, not endless scrolling</h1>
          <p className="text-body-lg muted" style={{ margin: 0, maxWidth: 520 }}>Describe what you need and we will find it. Search, compare and checkout in one calm place. Free delivery on orders over $75.</p>
          <form className="searchbar" style={{ maxWidth: 560, height: 56 }} onSubmit={(e) => { e.preventDefault(); nav(`/ai?q=${encodeURIComponent(q || 'A warm lamp for a small desk, under $60')}`); }}>
            <Icon n="sparkle" s={20} c="var(--color-accent)" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try: a warm lamp for a small desk, under $60" aria-label="Ask the AI assistant" style={{ fontSize: 15 }} />
            <button className="btn btn-primary btn-sm" style={{ borderRadius: 99 }}>Ask AI</button>
          </form>
          <div className="row wrap g3"><Link to="/shop" className="btn btn-secondary">Browse the shop</Link><Link to="/visual-search" className="btn btn-ghost"><Icon n="camera" s={18} />Search by photo</Link></div>
        </div>
        <div className="hero-media">
          <div className="ai-panel" style={{ position: 'absolute', left: 24, bottom: 24, right: 24, background: '#fff', border: '1px solid var(--color-border-default)', boxShadow: 'var(--shadow-2)' }}>
            <div className="row g2" style={{ marginBottom: 8 }}><AITag /><b className="text-body-sm">Why this suits you</b></div>
            <p className="text-body-sm" style={{ margin: 0 }}>Matches your last two purchases (linen, neutral tones) and fits the $100 budget you set.</p>
            <div style={{ marginTop: 8 }}><SampleTag /></div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 16 }}>
        <div className="row between"><h2 className="text-h2">Shop by category</h2><Link to="/shop" className="btn btn-ghost">All products</Link></div>
        <div className="grid grid-3">{categories.map((c) => <CategoryCard key={c.id} c={c} />)}</div>
      </section>

      <section className="section">
        <div className="stack g2"><span className="text-overline">New</span><h2 className="text-h2">{user ? 'Your autumn edit' : 'Trending this week'}</h2></div>
        <div className="grid grid-4">{picks.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      <section className="section">
        <div className="stack g2"><span className="text-overline">Explore</span><h2 className="text-h2">Shop your way</h2><p className="muted text-body-lg" style={{ margin: 0 }}>Every AI element carries a blue tag so you can tell it from catalog data.</p></div>
        <div className="grid grid-3 keep">
          {features.map((f) => (
            <Link key={f.to} to={f.to} className="card flat stack g3" style={{ transition: 'box-shadow var(--motion-base)' }}>
              <span className="row between"><span className="avatar" style={{ width: 44, height: 44 }}><Icon n={f.icon} s={22} /></span>{f.tag ? <Badge kind="warning">{f.tag}</Badge> : <AITag />}</span>
              <b className="text-h4" style={{ fontSize: 20 }}>{f.t}</b><span className="muted text-body-sm">{f.d}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
