import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/Store.jsx';
import { Tabs, Button, Input, PageTitle, Icon, Checkbox } from '../components/ui.jsx';
import { ProductCard } from '../components/shop.jsx';
import { products } from '../data/products.js';
import { useState } from 'react';

export default function Account() {
  const [sp, setSp] = useSearchParams(); const tab = sp.get('tab') || 'profile';
  const { user, wish, dispatch, toast } = useStore(); const nav = useNavigate();
  const [name, setName] = useState(user?.name || ''); const [err, setErr] = useState('');
  if (!user && tab !== 'wishlist') return <div className="container"><div className="empty" style={{ padding: '80px 0' }}><Icon n="user" s={36} c="var(--color-text-muted)" /><h1 className="text-h2">Log in to see your account</h1><div className="row g3"><Link to="/login" className="btn btn-primary">Log in</Link><Link to="/register" className="btn btn-secondary">Create account</Link></div></div></div>;
  const items = wish.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  return (
    <div className="container" style={{ paddingBottom: 32 }}>
      <PageTitle eyebrow="Account" title={user ? `Hi, ${user.name}` : 'Your wishlist'} />
      <div style={{ margin: '24px 0' }}><Tabs value={tab} onChange={(t) => setSp({ tab: t })} tabs={[{ id: 'profile', label: 'Profile' }, { id: 'wishlist', label: `Wishlist (${wish.length})` }, { id: 'prefs', label: 'Preferences' }]} /></div>
      {tab === 'profile' && user && <form className="card stack g4" style={{ maxWidth: 520 }} onSubmit={(e) => { e.preventDefault(); if (name.trim().length < 2) return setErr('Enter your name.'); setErr(''); dispatch({ type: 'login', user: { ...user, name: name.trim() } }); toast('success', 'Profile saved'); }}>
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} error={err} /><Input label="Email" value={user.email} disabled readOnly help="Cannot be edited." />
        <div className="row g3"><Button>Save changes</Button><Button type="button" variant="secondary" onClick={() => { dispatch({ type: 'logout' }); nav('/'); }}>Log out</Button><Link className="btn btn-ghost" to="/dashboard">Orders</Link></div></form>}
      {tab === 'wishlist' && (items.length ? <div className="grid grid-4">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div> : <div className="empty card"><Icon n="heart" s={36} c="var(--color-text-muted)" /><b className="text-h4">Nothing saved yet</b><Link to="/shop" className="btn btn-primary">Browse the shop</Link></div>)}
      {tab === 'prefs' && <div className="card stack g4" style={{ maxWidth: 520 }}><b>Style and alerts</b><Checkbox label="Personalised AI picks" defaultChecked /><Checkbox label="Price drop alerts for saved items" defaultChecked /><Checkbox label="Newsletter" /><span className="muted text-caption">Saved in this browser only.</span></div>}
    </div>
  );
}
