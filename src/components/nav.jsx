import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Icon, AITag, Button, Input } from './ui.jsx';
import { useStore } from '../context/Store.jsx';
import { topNav } from '../data/mock.js';
import { Toasts } from './dash.jsx';

export const Logo = () => <Link to="/" className="logo"><i />Vantage</Link>;

export function Header({ onMenu }) {
  const { user, count, wish, dispatch } = useStore();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const submit = (e) => { e.preventDefault(); if (q.trim()) nav(`/shop?q=${encodeURIComponent(q.trim())}`); };
  return (
    <header className="header">
      <div className="header-in">
        <button className="icon-btn only-tablet" aria-label="Open menu" onClick={onMenu}><Icon n="menu" s={22} /></button>
        <Logo />
        <form className="searchbar" onSubmit={submit} role="search">
          <Icon n="search" s={18} c="var(--color-text-muted)" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search or ask the AI assistant" aria-label="Search" />
          <Link to={q ? `/ai?q=${encodeURIComponent(q)}` : '/ai'} title="Ask the AI assistant"><AITag /></Link>
        </form>
        <div className="row" style={{ marginLeft: 'auto', gap: 4 }}>
          {user ? (
            <Link to="/account" className="row hide-mobile" style={{ gap: 10, marginRight: 8 }} title="Account">
              <span className="avatar">{user.name.slice(0, 2).toUpperCase()}</span><span className="text-body-sm" style={{ fontWeight: 600 }}>Hi, {user.name}</span>
            </Link>
          ) : <Link to="/login" className="btn btn-secondary hide-mobile">Log in</Link>}
          <Link to="/account?tab=wishlist" className="icon-btn" aria-label="Wishlist" style={{ display: 'inline-flex' }}><Icon n="heart" s={22} />{wish.length > 0 && <span className="count" style={{ background: 'var(--color-text-primary)' }}>{wish.length}</span>}</Link>
          <Link to="/cart" className="icon-btn" aria-label={`Cart, ${count} items`}><Icon n="cart" s={22} />{count > 0 && <span className="count">{count}</span>}</Link>
        </div>
      </div>
    </header>
  );
}

export function Navbar() {
  const loc = useLocation();
  const cat = new URLSearchParams(loc.search).get('cat');
  return (
    <div className="navwrap"><nav className="navbar" aria-label="Main">
      {topNav.map((n) => {
        const active = n.key === 'ai' ? loc.pathname.startsWith('/ai') : loc.pathname === '/shop' && cat === n.key;
        return <Link key={n.key} to={n.to} className={`${active ? 'active' : ''} ${n.sale ? 'sale' : ''}`}>{n.label}{n.ai && <AITag />}</Link>;
      })}
    </nav></div>
  );
}

export function MobileDrawer({ open, onClose }) {
  const { user, dispatch } = useStore();
  if (!open) return null;
  return (
    <>
      <div className="drawer-bg" onClick={onClose} />
      <aside className="drawer" aria-label="Menu">
        <div className="row between"><Logo /><button className="icon-btn" aria-label="Close menu" onClick={onClose}><Icon n="x" s={22} /></button></div>
        {topNav.map((n) => <Link key={n.key} to={n.to} onClick={onClose} className={`item ${n.sale ? 'sale' : ''}`}><span className="row g2">{n.label}{n.ai && <AITag />}</span><Icon n="chevron" s={18} style={{ transform: 'rotate(-90deg)' }} /></Link>)}
        <Link to="/dashboard" onClick={onClose} className="item">Customer dashboard<Icon n="chevron" s={18} style={{ transform: 'rotate(-90deg)' }} /></Link>
        <Link to="/admin" onClick={onClose} className="item">Admin<Icon n="chevron" s={18} style={{ transform: 'rotate(-90deg)' }} /></Link>
        <div style={{ marginTop: 'auto' }} className="stack g2">
          {user ? <Button variant="secondary" block onClick={() => { dispatch({ type: 'logout' }); onClose(); }}>Log out</Button> : <>
            <Link to="/login" onClick={onClose} className="btn btn-primary btn-block">Log in</Link>
            <Link to="/register" onClick={onClose} className="btn btn-secondary btn-block">Create account</Link></>}
        </div>
      </aside>
    </>
  );
}

export function TabBar() {
  const { wish } = useStore();
  const items = [['/', 'Home', 'home'], ['/shop', 'Search', 'search'], ['/ai', 'AI', 'sparkle'], ['/account?tab=wishlist', 'Saved', 'heart'], ['/account', 'Account', 'user']];
  const loc = useLocation();
  return (
    <nav className="tabbar" aria-label="Tabs">
      {items.map(([to, label, icon]) => {
        const path = to.split('?')[0];
        const active = path === '/' ? loc.pathname === '/' : loc.pathname.startsWith(path) && !(label === 'Account' && loc.search.includes('wishlist')) && !(label === 'Saved' && !loc.search.includes('wishlist'));
        return <Link key={label} to={to} className={active ? 'active' : ''}><Icon n={icon} s={22} />{label}</Link>;
      })}
    </nav>
  );
}

export function Footer() {
  const [email, setEmail] = useState(''); const [sent, setSent] = useState(false); const [err, setErr] = useState('');
  const join = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Enter a valid email address.');
    setErr(''); setSent(true);
  };
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="stack g3">
          <span className="logo" style={{ color: '#fff' }}><i />Vantage</span>
          <span style={{ font: '400 14px/20px var(--font-sans)', color: '#C6C6BE', maxWidth: 280 }}>Get early access to new drops and AI picks. No spam.</span>
          {sent ? <span className="badge success" style={{ alignSelf: 'flex-start' }}>Thanks, you are on the list</span> : (
            <form className="nl" onSubmit={join} noValidate><input aria-label="Email address" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} /><Button size="sm" style={{ minHeight: 44 }}>Join</Button></form>
          )}
          {err && <span style={{ color: '#ff9a8c', font: '400 13px var(--font-sans)' }}>{err}</span>}
        </div>
        <div><h5>Shop</h5><Link to="/shop?cat=new">New in</Link><Link to="/shop?cat=women">Women</Link><Link to="/shop?cat=men">Men</Link><Link to="/shop?cat=home">Home</Link><Link to="/shop">Gift cards</Link></div>
        <div><h5>Support</h5><Link to="/dashboard">Order tracking</Link><Link to="/dashboard">Returns</Link><Link to="/checkout">Shipping</Link><Link to="/ai">Contact us</Link></div>
        <div><h5>Company</h5><Link to="/">About</Link><Link to="/">Careers</Link><Link to="/">Sustainability</Link><Link to="/observatory">Observatory</Link><Link to="/design-system">Design system</Link></div>
      </div>
      <hr style={{ border: 0, borderTop: '1px solid #3A3A36', margin: '28px 0 16px' }} />
      <div className="row between wrap g3" style={{ font: '400 12px var(--font-sans)', color: '#9A9A93' }}>
        <span>2026 Vantage. Sample content for design only.</span><span>Privacy · Terms · Cookies</span>
      </div>
    </footer>
  );
}

export function Layout() {
  const [menu, setMenu] = useState(false);
  const loc = useLocation();
  return (
    <>
      <Header onMenu={() => setMenu(true)} />
      <Navbar />
      <MobileDrawer open={menu} onClose={() => setMenu(false)} />
      <main key={loc.pathname}><Outlet /></main>
      <Footer />
      <TabBar />
      <Toasts />
    </>
  );
}

export function Sidebar({ items, collapsed }) {
  return (
    <aside className="sidebar" aria-label="Section">
      {items.map((it) => (
        <NavLink key={it.to} to={it.to} end className={({ isActive }) => (isActive ? 'active' : '')} title={it.label}>
          <Icon n={it.icon} s={20} />{!collapsed && it.label}{it.badge && !collapsed && <span className="cnt">{it.badge}</span>}
        </NavLink>
      ))}
    </aside>
  );
}

export function DashLayout({ items, title, children }) {
  return (
    <div className="dash">
      <Sidebar items={items} />
      <div className="dash-main">
        <div className="dash-tabs scroll-x" style={{ gap: 8 }}>
          {items.map((it) => <NavLink key={it.to} to={it.to} end className={({ isActive }) => `chip ${isActive ? 'on' : ''}`}><Icon n={it.icon} s={16} />{it.label}</NavLink>)}
        </div>
        {children}
      </div>
    </div>
  );
}
