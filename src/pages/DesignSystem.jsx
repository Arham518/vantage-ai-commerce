import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon, Button, Badge, AITag, SampleTag, StatusBadge, Input, Select, Checkbox, Radio, RangeSlider, Upload, Rating, Price, Tabs } from '../components/ui.jsx';
import { ProductCard, ProductCardSkeleton, CategoryCard, ProductGallery, WishlistButton, CartItem } from '../components/shop.jsx';
import { ChatBubble, PromptInput, ProcessingIndicator, RecommendationCard, InsightPanel, ProductComparison } from '../components/ai.jsx';
import { AnalyticsCard, BarChart, DataTable, orderColumns, Notification, ActivityTimeline } from '../components/dash.jsx';
import { Sidebar } from '../components/nav.jsx';
import { products, categories } from '../data/products.js';
import { orders, revenue, activity } from '../data/mock.js';

const neutrals = [['50', '#F6F6F3', 'bg-canvas'], ['100', '#EDEDE8', 'bg-subtle'], ['200', '#DEDED7', 'border-default'], ['300', '#C6C6BE', ''], ['400', '#9A9A93', 'text-disabled'], ['500', '#8A8A83', 'border-strong'], ['600', '#5C5E62', 'text-muted'], ['700', '#3A3A36', 'text-secondary'], ['800', '#232529', ''], ['900', '#15171A', 'text-primary']];
const accents = [['50', '#EAF0FF', 'accent-tint'], ['100', '#D3E0FF', ''], ['300', '#8EA9FF', ''], ['500', '#2D5BFF', 'accent'], ['600', '#1F44D6', 'accent-hover'], ['700', '#1736B0', 'accent-pressed'], ['900', '#0D1F66', '']];
const semantic = [['Success', '#0F6A3F', '#E4F5EC', 'Order placed, payment confirmed, in stock'], ['Warning', '#7A4F00', '#FFF4D6', 'Low stock, sample data, placeholder feature'], ['Danger', '#A4200F', '#FDE8E6', 'Validation errors, payment failure, out of stock'], ['Info / AI', '#1F44D6', '#EAF0FF', 'AI-generated content, tips, links']];
const charts = [['Blue', '#2D5BFF'], ['Orange', '#B85200'], ['Teal', '#0B7A7A'], ['Violet', '#6B46C1'], ['Slate', '#5C5E62']];
const types = [['text-display', 'Display 64/68, 600, -0.03em', 'Shop with intent, not endless scrolling'], ['text-h1', 'Heading 1 48/52', 'Your autumn edit'], ['text-h2', 'Heading 2 36/40', 'Trending this week'], ['text-h3', 'Heading 3 28/34', 'Order summary'], ['text-h4', 'Heading 4 22/28', 'Linen overshirt, sand'], ['text-body-lg', 'Body large 18/28', 'Describe what you need and we will find it.'], ['', 'Body 16/24', 'Free delivery on orders over $75.'], ['text-body-sm', 'Body small 14/20', 'Ships in 2 to 3 working days.'], ['text-caption', 'Caption 12/16, 500', 'Updated 4 min ago'], ['text-overline', 'Overline 12/16, 600', 'New arrivals'], ['text-mono', 'JetBrains Mono 500 13/20', 'ORD-20418   SKU LNN-OVR-SND-M   200 OK 142ms']];
const spaces = [4, 8, 12, 16, 24, 32, 48, 64, 96];
const radii = [['sm', 6, 'Badges, checkboxes'], ['md', 10, 'Buttons, inputs'], ['lg', 16, 'Cards, panels'], ['xl', 24, 'Modals, hero media'], ['full', 9999, 'Pills, avatars']];

const Sec = ({ id, n, title, sub, children }) => (
  <section id={id} className="stack g4" style={{ padding: '32px 0', borderTop: '1px solid var(--color-border-default)' }}>
    <div className="stack g2"><span className="mono" style={{ color: 'var(--color-accent)' }}>{n}</span><h2 className="text-h2">{title}</h2>{sub && <p className="muted" style={{ margin: 0 }}>{sub}</p>}</div>{children}
  </section>
);
const Spec = ({ name, tag, children }) => (
  <div className="card stack g4"><div className="row wrap g3"><b style={{ fontSize: 18 }}>{name}</b><span className="badge ai">{tag}</span></div>{children}</div>
);
const Lbl = ({ children }) => <span className="mono muted" style={{ fontSize: 11 }}>{children}</span>;

export default function DesignSystem() {
  const [sel, setSel] = useState('featured'); const [rng, setRng] = useState([20, 180]);
  const [rate, setRate] = useState(3); const [tab, setTab] = useState('a'); const [pv, setPv] = useState('');
  const [added, setAdded] = useState(false); const [cmp, setCmp] = useState(false);
  const p = products[0]; const lamp = products[1];
  const cartLine = (id, stock) => ({ id, color: 'Sand', size: 'M', qty: 1, p: { ...products.find((x) => x.id === id), stock } });
  return (
    <div className="container" style={{ paddingBottom: 48 }}>
      <div className="stack g4" style={{ padding: '40px 0 24px' }}>
        <div className="row wrap g3"><span className="badge ai">Phase 1 and 2</span><span className="mono muted">DESIGN SYSTEM / COMPONENTS</span></div>
        <h1 className="text-h1">Vantage design system</h1>
        <p className="text-body-lg muted" style={{ margin: 0, maxWidth: 820 }}>A calm, fast, AI-native store. Neutral first, one blue accent, four meaning colours. Blue means "you can act" or "AI made this". Everything here is a live component used by the pages of this site.</p>
        <div className="row wrap g2">{[['colors', 'Colours'], ['type', 'Typography'], ['space', 'Spacing and shape'], ['buttons', 'Buttons'], ['nav', 'Navigation'], ['shop', 'E-commerce'], ['ai', 'AI'], ['forms', 'Forms'], ['dash', 'Dashboard']].map(([id, l]) => <a key={id} href={`#${id}`} className="chip">{l}</a>)}</div>
      </div>

      <Sec id="colors" n="01" title="Colour" sub="Warm greys so white surfaces feel clean on the off-white canvas. One blue accent.">
        <b>Neutral ramp</b><div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(120px,1fr))', gap: 12 }}>{neutrals.map(([k, h, n]) => <Chip key={k} k={k} h={h} n={n} />)}</div>
        <b>Accent ramp</b><div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(120px,1fr))', gap: 12 }}>{accents.map(([k, h, n]) => <Chip key={k} k={k} h={h} n={n} />)}</div>
        <b>Semantic</b><div className="grid grid-2" style={{ gap: 12 }}>{semantic.map(([n, c, bg, t]) => <div key={n} style={{ background: bg, color: c, borderRadius: 12, padding: 16 }}><b>{n}: sample message</b><div className="text-body-sm">text {c} on {bg}. {t}</div></div>)}</div>
        <b>Chart palette</b><div className="row wrap g3">{charts.map(([n, h]) => <span key={n} className="row g2"><i style={{ width: 28, height: 28, borderRadius: 8, background: h }} /><span className="text-body-sm">{n} <span className="mono muted">{h}</span></span></span>)}</div>
      </Sec>

      <Sec id="type" n="02" title="Typography" sub="Inter for the interface, JetBrains Mono for machine-like data. Weights 400 and 600; 500 only on captions and mono.">
        <div className="stack g4">{types.map(([c, d, t]) => <div key={d} className="stack" style={{ gap: 4, borderBottom: '1px solid var(--color-border-default)', paddingBottom: 12 }}><Lbl>{c || 'text-body'} · {d}</Lbl><div className={c} style={c === '' ? {} : undefined}>{t}</div></div>)}</div>
      </Sec>

      <Sec id="space" n="03" title="Spacing, shape and elevation" sub="4px base unit, five radii, three shadows, one motion curve.">
        <div className="stack g2">{spaces.map((s, i) => <div key={s} className="row g3"><span className="mono" style={{ width: 90 }}>space-{[1, 2, 3, 4, 6, 8, 12, 16, 24][i]}</span><span className="mono muted" style={{ width: 40 }}>{s}px</span><i style={{ height: 14, width: s * 3, background: 'var(--color-accent)', borderRadius: 3 }} /></div>)}</div>
        <div className="row wrap g4">{radii.map(([n, r, u]) => <div key={n} className="stack g2" style={{ width: 150 }}><div style={{ height: 80, background: 'var(--color-accent-tint)', border: '1.5px solid var(--color-accent)', borderRadius: r }} /><b className="text-body-sm">radius-{n}</b><span className="muted text-caption">{r === 9999 ? '9999px' : r + 'px'}. {u}</span></div>)}</div>
        <div className="row wrap g6">{[1, 2, 3].map((n) => <div key={n} className="stack g2" style={{ width: 180, height: 90, background: '#fff', borderRadius: 16, padding: 14, boxShadow: `var(--shadow-${n})` }}><b className="text-body-sm">shadow-{n}</b><span className="muted text-caption">{['Cards at rest', 'Dropdowns, hover', 'Modals, quick view'][n - 1]}</span></div>)}</div>
        <div className="table-wrap"><table className="table"><thead><tr><th>Breakpoint</th><th>Width</th><th>What changes</th></tr></thead><tbody>
          {[['bp-desktop', '1440 and up', 'Full nav, 3 to 4 column grid, side filters visible'], ['bp-laptop', '1280 to 1439', 'Narrower margins, side filters visible'], ['bp-tablet', '768 to 1279', '2 to 3 columns, filters in a slide-over, hamburger menu'], ['bp-mobile', 'up to 767', '2-column grid, bottom tab bar, sticky add-to-cart, filters in a sheet']].map((r) => <tr key={r[0]}><td className="mono">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table></div>
      </Sec>

      <Sec id="buttons" n="04" title="Buttons" sub="States shown for every variant.">
        <div className="row wrap g3"><Button>Default</Button><Button style={{ background: 'var(--color-accent-hover)' }}>Hover</Button><Button style={{ background: 'var(--color-accent-pressed)' }}>Pressed</Button><Button style={{ outline: '3px solid var(--color-accent)', outlineOffset: 2 }}>Focus</Button><Button disabled>Disabled</Button><Button loading>Loading</Button><Button variant="secondary">Secondary</Button><Button variant="ghost">Ghost</Button><Button size="sm">Small</Button><Button icon="cart">With icon</Button></div>
        <div className="row wrap g3"><Badge>Neutral</Badge><AITag /><Badge kind="success">In stock</Badge><Badge kind="warning">Low stock</Badge><Badge kind="danger">Out of stock</Badge><SampleTag /><Badge kind="warning">Placeholder</Badge></div>
        <Tabs value={tab} onChange={setTab} tabs={[{ id: 'a', label: 'Overview' }, { id: 'b', label: 'Details' }, { id: 'c', label: 'Reviews' }]} />
      </Sec>

      <Sec id="nav" n="05" title="Navigation components" sub="Header, navbar, sidebar, mobile navigation and footer are live in this page's frame. Sidebar variants:">
        <div className="row wrap g6" style={{ alignItems: 'flex-start' }}>
          <div className="card" style={{ padding: 0, width: 240 }}><Sidebar items={[{ to: '/design-system', label: 'Overview', icon: 'grid' }, { to: '/x1', label: 'Orders', icon: 'cart' }, { to: '/x2', label: 'Products', icon: 'box' }, { to: '/x3', label: 'Customers', icon: 'users' }, { to: '/x4', label: 'Inventory', icon: 'chart', badge: 3 }, { to: '/x5', label: 'AI insights', icon: 'sparkle' }]} /></div>
          <div className="card" style={{ padding: 0, width: 72 }}><Sidebar collapsed items={[{ to: '/design-system', label: 'Overview', icon: 'grid' }, { to: '/x1', label: 'Orders', icon: 'cart' }, { to: '/x2', label: 'Products', icon: 'box' }]} /></div>
          <div className="stack g2"><Lbl>MobileNav / tab-bar (fixed under 768px)</Lbl><div className="row g4 card" style={{ padding: 12 }}>{[['home', 'Home'], ['search', 'Search'], ['sparkle', 'AI'], ['heart', 'Saved'], ['user', 'Account']].map(([i, l], k) => <span key={l} className="stack" style={{ alignItems: 'center', font: '500 11px var(--font-sans)', color: k === 0 ? 'var(--color-accent)' : 'var(--color-text-muted)' }}><Icon n={i} s={22} />{l}</span>)}</div></div>
        </div>
      </Sec>

      <Sec id="shop" n="06" title="E-commerce components" sub="Plain data props, so they work with mock JSON today and an API later.">
        <Spec name="Product card" tag="ecommerce/ProductCard"><div className="row wrap g4" style={{ alignItems: 'flex-start' }}>
          <div style={{ width: 240 }}><Lbl>default (hover for quick view)</Lbl><ProductCard p={p} onQuickView={() => {}} /></div>
          <div style={{ width: 240 }}><Lbl>sale</Lbl><ProductCard p={products[7]} /></div>
          <div style={{ width: 240 }}><Lbl>out of stock</Lbl><ProductCard p={products[6]} /></div>
          <div style={{ width: 240 }}><Lbl>loading</Lbl><ProductCardSkeleton /></div></div></Spec>
        <div className="grid grid-2">
          <Spec name="Product gallery" tag="ecommerce/ProductGallery"><ProductGallery /></Spec>
          <div className="stack g4">
            <Spec name="Price" tag="ecommerce/Price"><div className="stack g3"><Price p={p} type="reg" /><Price p={products[0]} type="sale" /><Price p={{ price: 49 }} type="reg" /><span className="tnum" style={{ font: '600 22px var(--font-sans)' }}>$49.00 to $129.00</span><div><span className="tnum" style={{ font: '600 22px var(--font-sans)' }}>$24.00</span><div className="muted text-caption">$4.80 per 100 ml</div></div></div></Spec>
            <Spec name="Rating" tag="ecommerce/Rating"><div className="stack g3"><Rating value={4.6} reviews={128} /><Rating mode="input" value={rate} onChange={setRate} /></div></Spec>
            <Spec name="Wishlist button" tag="ecommerce/WishlistButton"><div className="row g3"><WishlistButton id="p1" /><WishlistButton id="p2" /></div></Spec>
            <Spec name="Category card" tag="ecommerce/CategoryCard"><CategoryCard c={categories[2]} /></Spec>
          </div>
        </div>
        <Spec name="Cart item" tag="ecommerce/CartItem"><div className="stack g3"><CartItem line={cartLine('p1', 14)} index={99} /><CartItem line={cartLine('p5', 2)} index={99} /><CartItem line={cartLine('p7', 0)} index={99} /></div></Spec>
      </Sec>

      <Sec id="ai" n="07" title="AI components" sub="Every AI element carries a blue AI tag. None of these call a model: they are the UI a backend response fills.">
        <Spec name="AI chat bubble" tag="ai/ChatBubble"><div className="stack g3"><ChatBubble role="user">Find me a home office setup under $200, neutral colours.</ChatBubble><ChatBubble chips={['Under $100', 'In linen', 'Show 3 outfits']}>I found 5 items that fit $186 in total. The desk lamp and chair match your neutral palette.</ChatBubble><ChatBubble state="streaming">Searching your catalog</ChatBubble><ChatBubble state="error" onRetry={() => {}} /></div></Spec>
        <div className="grid grid-2"><Spec name="Prompt input" tag="ai/PromptInput"><PromptInput value={pv} onChange={setPv} onSend={() => setPv('')} budget={60} setBudget={() => {}} /></Spec>
          <Spec name="AI processing indicator" tag="ai/ProcessingIndicator"><ProcessingIndicator steps={['Understanding your request', 'Searching the catalog', 'Filtering by budget and style', 'Choosing the best matches']} active={1} /></Spec></div>
        <div className="grid grid-2"><Spec name="Recommendation card" tag="ai/RecommendationCard"><RecommendationCard p={lamp} match={92} reason="Warm light and a small base, as you asked. Fits under $60." added={added} compared={cmp} onAdd={() => setAdded(true)} onCompare={() => setCmp(!cmp)} /></Spec>
          <Spec name="AI insight panel" tag="ai/InsightPanel"><InsightPanel bullets={['Reviewers say it runs half a size large.', 'Fabric holds shape after 20 washes (based on 41 reviews).', 'Often bought with the Linen trousers.']} source="Based on: 128 reviews, product specs. Sample text, not generated." /></Spec></div>
        <Spec name="Product comparison" tag="ai/ProductComparison"><ProductComparison items={products.slice(1, 4)} pickId="p2" verdict="the brass lamp is the best match for a small desk and a warm look." /></Spec>
      </Sec>

      <Sec id="forms" n="08" title="Form components" sub="Native HTML controls for checkbox, radio and file input so accessibility comes free.">
        <Spec name="Input" tag="forms/Input"><div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))' }}><Input label="Default" placeholder="Placeholder" /><Input label="With icon" icon="search" placeholder="Search" /><Input label="Error" defaultValue="ayesha@" error="Enter a valid email address." /><Input label="Disabled" value="Locked" disabled readOnly help="Cannot be edited." /></div></Spec>
        <div className="grid grid-2"><Spec name="Select" tag="forms/Select"><div style={{ minHeight: 250 }}><Select label="Sort" prefix="Sort by: " value={sel} onChange={setSel} options={[{ value: 'featured', label: 'Featured' }, { value: 'low', label: 'Price: low to high' }, { value: 'high', label: 'Price: high to low' }, { value: 'rated', label: 'Best rated' }]} /></div></Spec>
          <div className="stack g4"><Spec name="Checkbox" tag="forms/Checkbox"><div className="row wrap g4"><Checkbox label="In stock only" /><Checkbox label="Free delivery" defaultChecked /><Checkbox label="Gift wrap" disabled /><Checkbox label="Member price" disabled defaultChecked /></div></Spec>
            <Spec name="Radio" tag="forms/Radio"><div className="row wrap g4"><Radio name="d" label="Standard" defaultChecked /><Radio name="d" label="Express" /><Radio name="d" label="Pickup" disabled /></div></Spec>
            <Spec name="Range slider" tag="forms/RangeSlider"><RangeSlider label="Price range" value={rng} onChange={setRng} /></Spec></div></div>
        <Spec name="Upload" tag="forms/Upload"><div style={{ maxWidth: 420 }}><Upload /></div><span className="muted text-caption">Try a JPG/PNG to see uploading and success; a larger file or other type shows the error state; drag over for the drag state.</span></Spec>
      </Sec>

      <Sec id="dash" n="09" title="Dashboard components" sub="Numbers are labelled Sample data or Simulated until a real API feeds them.">
        <div className="grid grid-2"><AnalyticsCard label="Revenue" value="$48,210" delta="+12.4%" spark={[3, 4, 3.6, 5, 4.8, 6, 7]} /><AnalyticsCard label="Return rate" value="3.1%" delta="+0.6%" up={false} spark={[6, 5.5, 5.6, 4.5, 4.6, 3.8, 3.1]} /></div>
        <BarChart title="Revenue by month" data={revenue} />
        <DataTable columns={orderColumns} rows={orders.slice(0, 5)} caption="Click a row to select it. Sort arrows on header click. Sample data." />
        <div className="row wrap g3">{['paid', 'shipped', 'pending', 'failed', 'refunded'].map((s) => <StatusBadge key={s} status={s} />)}</div>
        <div className="stack g3" style={{ maxWidth: 420 }}><Notification type="success" title="Added to cart" text="Linen overshirt, size M" /><Notification type="error" title="Payment failed" text="No money was taken. Try another card." /><Notification type="info" title="New AI picks" text="3 items match your saved style." /></div>
        <div style={{ maxWidth: 420 }}><ActivityTimeline items={activity} /></div>
      </Sec>
    </div>
  );
}
const Chip = ({ k, h, n }) => (
  <div style={{ border: '1px solid var(--color-border-default)', borderRadius: 12, overflow: 'hidden', background: '#fff' }}>
    <div style={{ height: 56, background: h }} /><div style={{ padding: 10 }} className="stack"><b className="text-caption">{k} {n}</b><span className="mono muted" style={{ fontSize: 12 }}>{h}</span></div>
  </div>
);
