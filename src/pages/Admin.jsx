import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { DashLayout } from '../components/nav.jsx';
import { AnalyticsCard, BarChart, LineChart, DataTable, orderColumns, ActivityTimeline } from '../components/dash.jsx';
import { StatusBadge, Button, Badge, SampleTag, AITag, Input, Select, Icon } from '../components/ui.jsx';
import { orders, revenue, activity } from '../data/mock.js';
import { products, fmt, priceOf } from '../data/products.js';

const items = [{ to: '/admin', label: 'Overview', icon: 'grid' }, { to: '/admin/orders', label: 'Orders', icon: 'cart' }, { to: '/admin/products', label: 'Products', icon: 'box' }, { to: '/admin/customers', label: 'Customers', icon: 'users' }, { to: '/admin/inventory', label: 'Inventory', icon: 'chart', badge: 3 }, { to: '/admin/insights', label: 'AI insights', icon: 'sparkle' }];
const H = ({ t, sub, children }) => <div className="row between wrap g3"><div><span className="text-overline">Admin dashboard</span><h1 className="text-h2">{t}</h1>{sub && <span className="muted text-body-sm">{sub}</span>}</div>{children}</div>;

function Overview() {
  return <><H t="Overview" sub="Sample data, last 30 days"><Badge kind="warning">Sample data</Badge></H>
    <div className="grid grid-4"><AnalyticsCard label="Revenue" value="$48,210" delta="+12.4%" spark={[3, 4, 3.6, 5, 4.8, 6, 7]} /><AnalyticsCard label="Return rate" value="3.1%" delta="+0.6%" up={false} spark={[6, 5.5, 5.6, 4.5, 4.6, 3.8, 3.1]} /><AnalyticsCard label="Orders" value="1,284" delta="+9.1%" spark={[2, 3, 3, 4, 4, 5, 6]} /><AnalyticsCard label="Conversion" value="3.8%" delta="+0.3%" spark={[3, 3, 4, 3.6, 4, 4.4, 4.8]} /></div>
    <div className="grid grid-2"><BarChart title="Revenue by month" data={revenue} /><ActivityTimeline items={activity} /></div>
    <DataTable columns={orderColumns} rows={orders.slice(0, 5)} caption="Latest orders. Sample data." /></>;
}
function Orders() {
  const [s, setS] = useState('all'); const [list, setList] = useState(orders);
  const rows = list.filter((o) => s === 'all' || o.status === s);
  return <><H t="Orders" sub={`${rows.length} orders`} />
    <div className="seg" style={{ alignSelf: 'flex-start' }}>{['all', 'paid', 'shipped', 'pending', 'failed', 'refunded'].map((x) => <button key={x} className={s === x ? 'on' : ''} onClick={() => setS(x)}>{x[0].toUpperCase() + x.slice(1)}</button>)}</div>
    <DataTable columns={orderColumns} rows={rows} onView={(o) => setList(list.map((x) => (x.id === o.id && x.status === 'pending' ? { ...x, status: 'shipped' } : x)))} caption="View on a pending order marks it shipped (local only). Sample data." /></>;
}
function Products() {
  const [list, setList] = useState(products.map((p) => ({ ...p, active: true }))); const [q, setQ] = useState('');
  const cols = [{ k: 'name', label: 'Product' }, { k: 'category', label: 'Category' }, { k: 'price', label: 'Price', num: true, render: (r) => fmt(priceOf(r)) }, { k: 'stock', label: 'Stock', num: true }, { k: 'active', label: 'Status', render: (r) => <button className={`vote ${r.active ? 'on' : ''}`} onClick={(e) => { e.stopPropagation(); setList(list.map((x) => (x.id === r.id ? { ...x, active: !x.active } : x))); }}>{r.active ? 'Active' : 'Hidden'}</button> }];
  return <><H t="Products" sub={`${list.length} products`} /><div style={{ maxWidth: 360 }}><Input aria-label="Search products" icon="search" placeholder="Search products" value={q} onChange={(e) => setQ(e.target.value)} /></div>
    <DataTable columns={cols} rows={list.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))} caption="Toggle Active/Hidden. Sample data, saved in this page only." /></>;
}
function Customers() {
  const rows = [{ id: 'c1', name: 'Ayesha K.', orders: 14, spent: 1284, tier: 'Gold' }, { id: 'c2', name: 'Bilal R.', orders: 6, spent: 512, tier: 'Silver' }, { id: 'c3', name: 'Sara I.', orders: 9, spent: 940, tier: 'Silver' }, { id: 'c4', name: 'Hamza R.', orders: 2, spent: 112, tier: 'New' }, { id: 'c5', name: 'Danish Q.', orders: 4, spent: 388, tier: 'New' }];
  return <><H t="Customers" sub="Sample data" /><DataTable columns={[{ k: 'name', label: 'Customer' }, { k: 'orders', label: 'Orders', num: true }, { k: 'spent', label: 'Spent', num: true, render: (r) => '$' + r.spent }, { k: 'tier', label: 'Tier', render: (r) => <Badge kind={r.tier === 'Gold' ? 'warning' : r.tier === 'New' ? 'info' : ''}>{r.tier}</Badge> }]} rows={rows} /></>;
}
function Inventory() {
  const [stock, setStock] = useState(Object.fromEntries(products.map((p) => [p.id, p.stock])));
  const low = products.filter((p) => stock[p.id] <= 5);
  return <><H t="Inventory" sub={`${low.length} items low or out of stock`} />
    <div className="table-wrap"><table className="table"><thead><tr><th>Product</th><th>SKU</th><th>Stock</th><th>Status</th><th>Restock</th></tr></thead><tbody>{products.map((p) => <tr key={p.id}><td>{p.name}</td><td className="mono">LNN-{p.id.toUpperCase()}</td><td className="tnum">{stock[p.id]}</td><td>{stock[p.id] === 0 ? <Badge kind="danger">Out of stock</Badge> : stock[p.id] <= 5 ? <Badge kind="warning">Low stock</Badge> : <Badge kind="success">In stock</Badge>}</td><td><Button size="sm" variant="secondary" onClick={() => setStock({ ...stock, [p.id]: stock[p.id] + 10 })}>+10</Button></td></tr>)}</tbody></table></div></>;
}
function Insights() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  return <><H t="AI insights"><Badge kind="warning">Placeholder: forecast is mock data</Badge></H>
    <div className="grid grid-2"><div className="card stack g4"><div className="row g2"><AITag /><b>Demand forecast</b><SampleTag /></div><LineChart labels={months} series={[{ name: 'Actual', data: [30, 34, 33, 40, 44, 52] }, { name: 'Forecast', data: [31, 33, 36, 41, 47, 55] }]} /></div>
      <div className="ai-panel stack g3"><div className="row g2"><AITag /><b>Recommendations</b></div><ul className="stack g2 text-body-sm" style={{ margin: 0, paddingLeft: 20 }}><li>Restock Linen overshirt: 3 left, demand up 18%.</li><li>Brass desk lamp is often bought with the Oak desk. Create a bundle.</li><li>Return rate rose 0.6% on knitwear. Review size guidance.</li></ul><span className="muted text-caption">Sample text, not generated.</span></div></div></>;
}

export default function Admin() {
  return <DashLayout items={items}><Routes><Route index element={<Overview />} /><Route path="orders" element={<Orders />} /><Route path="products" element={<Products />} /><Route path="customers" element={<Customers />} /><Route path="inventory" element={<Inventory />} /><Route path="insights" element={<Insights />} /></Routes></DashLayout>;
}
