import { Link } from 'react-router-dom';
import { useStore } from '../context/Store.jsx';
import { CartItem } from '../components/shop.jsx';
import { Button, PageTitle, Icon, AITag } from '../components/ui.jsx';
import { fmt } from '../data/products.js';

export function Summary({ subtotal, shipping, discount = 0, children, title = 'Order summary' }) {
  const total = subtotal + shipping - discount;
  return (
    <aside className="card stack g4" style={{ position: 'sticky', top: 80 }}>
      <h2 className="text-h4">{title}</h2>
      <div className="row between text-body-sm"><span className="muted">Subtotal</span><span className="tnum">{fmt(subtotal)}</span></div>
      <div className="row between text-body-sm"><span className="muted">Delivery</span><span className="tnum">{shipping ? fmt(shipping) : 'Free'}</span></div>
      {discount > 0 && <div className="row between text-body-sm"><span className="muted">Discount</span><span className="tnum" style={{ color: 'var(--color-success)' }}>-{fmt(discount)}</span></div>}
      <hr className="divider" />
      <div className="row between"><b>Total</b><b className="tnum" style={{ fontSize: 22 }}>{fmt(total)}</b></div>
      {children}
    </aside>
  );
}

export default function Cart() {
  const { lines, subtotal, dispatch } = useStore();
  const hasBad = lines.some((l) => l.p.stock === 0);
  const shipping = subtotal > 75 || subtotal === 0 ? 0 : 6;
  return (
    <div className="container" style={{ paddingBottom: 32 }}>
      <PageTitle eyebrow="Cart" title="Your cart" sub={lines.length ? `${lines.length} item${lines.length > 1 ? 's' : ''}. Free delivery on orders over $75.` : undefined} />
      {lines.length === 0 ? (
        <div className="empty card" style={{ marginTop: 24 }}><Icon n="cart" s={36} c="var(--color-text-muted)" /><b className="text-h4">Your cart is empty</b><span className="muted">Find something with the shop or ask the AI assistant.</span><div className="row g3"><Link to="/shop" className="btn btn-primary">Browse the shop</Link><Link to="/ai" className="btn btn-secondary">Ask AI <AITag /></Link></div></div>
      ) : (
        <div className="grid" style={{ gridTemplateColumns: 'minmax(0,1fr) 360px', alignItems: 'start', marginTop: 24 }} id="cart-grid">
          <div className="stack g3">{lines.map((l, i) => <CartItem key={i} line={l} index={i} />)}
            {hasBad && <div className="toast error" style={{ animation: 'none' }} role="alert"><Icon n="alert" s={20} c="#A4200F" /><div><b>Remove unavailable items to continue</b></div></div>}
            <button className="btn btn-ghost" style={{ alignSelf: 'flex-start' }} onClick={() => dispatch({ type: 'clear' })}>Clear cart</button></div>
          <Summary subtotal={subtotal} shipping={shipping}>
            {hasBad ? <Button block disabled>Checkout</Button> : <Link to="/checkout" className="btn btn-primary btn-block">Checkout</Link>}
            <Link to="/shop" className="btn btn-ghost btn-block">Continue shopping</Link>
          </Summary>
        </div>
      )}
      <style>{`@media(max-width:1023px){#cart-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
