import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DashLayout } from '../components/nav.jsx';
import { AnalyticsCard, DataTable, orderColumns, ActivityTimeline, Notification } from '../components/dash.jsx';
import { StatusBadge, Button, Tabs, SampleTag, Icon, Input } from '../components/ui.jsx';
import { ProductCard } from '../components/shop.jsx';
import { orders, activity } from '../data/mock.js';
import { products } from '../data/products.js';
import { useStore } from '../context/Store.jsx';

const nav = [{ to: '/dashboard', label: 'Overview', icon: 'grid' }, { to: '/account?tab=wishlist', label: 'Wishlist', icon: 'heart' }, { to: '/account', label: 'Profile', icon: 'user' }];
const track = ['Order placed', 'Payment confirmed', 'Packed', 'Shipped', 'Delivered'];

export default function Dashboard() {
  const { user } = useStore();
  const [tab, setTab] = useState('orders');
  const [open, setOpen] = useState(orders[1]);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');
  const mine = orders.filter((o) => (status === 'all' || o.status === status) && (o.id + o.customer).toLowerCase().includes(q.toLowerCase()));
  const stage = { paid: 1, shipped: 3, pending: 0, failed: 0, refunded: 4 }[open.status];
  return (
    <DashLayout items={nav}>
      <div className="row between wrap g3"><div><span className="text-overline">Customer dashboard</span><h1 className="text-h2">{user ? `Welcome, ${user.name}` : 'Your orders'}</h1></div><Link to="/shop" className="btn btn-primary">Continue shopping</Link></div>
      <div className="grid grid-3 keep"><AnalyticsCard label="Orders this year" value="14" delta="+3" spark={[1, 2, 2, 3, 3, 4, 5]} /><AnalyticsCard label="Total spent" value="$1,284" delta="+8.2%" spark={[2, 3, 3, 4, 4, 5, 6]} /><AnalyticsCard label="Loyalty points" value="2,410" delta="+120" spark={[1, 1, 2, 3, 4, 4, 5]} /></div>
      <Tabs value={tab} onChange={setTab} tabs={[{ id: 'orders', label: 'Orders' }, { id: 'tracking', label: 'Tracking' }, { id: 'recs', label: 'For you' }, { id: 'activity', label: 'Notifications' }]} />
      {tab === 'orders' && <div className="stack g4"><div className="row wrap g3"><div style={{ flex: '1 1 240px' }}><Input aria-label="Search orders" icon="search" placeholder="Search orders" value={q} onChange={(e) => setQ(e.target.value)} /></div><div className="seg">{['all', 'paid', 'shipped', 'pending'].map((s) => <button key={s} className={status === s ? 'on' : ''} onClick={() => setStatus(s)}>{s[0].toUpperCase() + s.slice(1)}</button>)}</div></div>
        <DataTable columns={orderColumns} rows={mine} onView={(o) => { setOpen(o); setTab('tracking'); }} caption="Sample data. Click View to track an order." /></div>}
      {tab === 'tracking' && <div className="card stack g6"><div className="row between wrap g3"><div className="stack"><b className="mono">{open.id}</b><span className="muted text-body-sm">{open.items} items, ${open.total.toFixed(2)}, placed {open.date}</span></div><div className="row g2"><StatusBadge status={open.status} /><SampleTag text="Simulated tracking" /></div></div>
        <ol className="stack g4" style={{ listStyle: 'none', margin: 0, padding: 0 }}>{track.map((t, i) => <li key={t} className="row g3"><span className="step-dot" style={{ background: i <= stage ? 'var(--color-accent)' : '#fff', borderColor: i <= stage ? 'var(--color-accent)' : 'var(--color-border-strong)' }}>{i <= stage && <Icon n="check" s={13} c="#fff" w={2.5} />}</span><span style={{ fontWeight: i === stage ? 600 : 400, color: i > stage ? 'var(--color-text-muted)' : undefined }}>{t}</span></li>)}</ol>
        {open.status === 'failed' && <Notification type="error" title="Payment failed" text="No money was taken. Try another card." />}</div>}
      {tab === 'recs' && <div className="stack g3"><div className="row g2"><span className="badge ai">AI</span><b>Matches your saved style</b></div><div className="grid grid-4">{products.filter((p) => p.stock > 0).slice(3, 7).map((p) => <ProductCard key={p.id} p={p} />)}</div></div>}
      {tab === 'activity' && <div className="grid grid-2"><ActivityTimeline items={activity} /><div className="stack g3"><Notification type="success" title="Order shipped" text="ORD-20417 is on its way." /><Notification type="info" title="New AI picks" text="3 items match your saved style." /><Notification type="error" title="Payment failed" text="No money was taken. Try another card." /></div></div>}
    </DashLayout>
  );
}
