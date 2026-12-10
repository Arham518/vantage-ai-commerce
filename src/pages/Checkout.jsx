import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/Store.jsx';
import { Input, Button, Radio, Checkbox, PageTitle, Icon, Select } from '../components/ui.jsx';
import { Summary } from './Cart.jsx';
import { fmt } from '../data/products.js';

const ship = { standard: ['Standard (3 to 5 days)', 0], express: ['Express (1 to 2 days)', 12], pickup: ['Pickup (ready tomorrow)', 0] };
const rules = {
  email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? '' : 'Enter a valid email address.'),
  name: (v) => (v.trim().length > 1 ? '' : 'Enter your full name.'),
  address: (v) => (v.trim().length > 4 ? '' : 'Enter your street address.'),
  city: (v) => (v.trim() ? '' : 'Enter your city.'),
  zip: (v) => (/^\d{4,6}$/.test(v) ? '' : 'Enter a 4 to 6 digit postcode.'),
  card: (v) => (v.replace(/\s/g, '').length === 16 ? '' : 'Card number must have 16 digits.'),
  exp: (v) => (/^(0[1-9]|1[0-2])\/\d{2}$/.test(v) ? '' : 'Use MM/YY.'),
  cvc: (v) => (/^\d{3,4}$/.test(v) ? '' : 'Enter 3 or 4 digits.'),
};

export default function Checkout() {
  const { lines, subtotal, dispatch, user, toast } = useStore();
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [v, setV] = useState({ email: user?.email || '', name: user?.name || '', address: '', city: '', zip: '', country: 'pk', card: '', exp: '', cvc: '' });
  const [err, setErr] = useState({});
  const [method, setMethod] = useState('standard');
  const [gift, setGift] = useState(false);
  const [code, setCode] = useState(''); const [discount, setDiscount] = useState(0); const [codeErr, setCodeErr] = useState('');
  const [busy, setBusy] = useState(false); const [payErr, setPayErr] = useState(false);
  const [done, setDone] = useState(null);
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: rules[k]?.(e.target.value) || '' }); };
  const blur = (k) => () => rules[k] && setErr({ ...err, [k]: rules[k](v[k]) });
  const validate = (keys) => { const e = {}; keys.forEach((k) => (e[k] = rules[k](v[k]))); setErr({ ...err, ...e }); return !Object.values(e).some(Boolean); };
  const shipCost = subtotal > 75 && method === 'standard' ? 0 : ship[method][1] + (method === 'standard' && subtotal <= 75 ? 6 : 0);
  const total = subtotal + shipCost + (gift ? 4 : 0) - discount;

  if (done) return (
    <div className="container"><div className="empty" style={{ padding: '80px 0' }}>
      <span className="avatar" style={{ width: 64, height: 64, background: 'var(--color-success-bg)' }}><Icon n="check" s={30} c="var(--color-success)" /></span>
      <h1 className="text-h2">Order placed</h1><p className="muted">Payment confirmed. Your order number is <span className="mono">{done}</span>.</p>
      <div className="row g3"><Link to="/dashboard" className="btn btn-primary">Track order</Link><Link to="/shop" className="btn btn-secondary">Keep shopping</Link></div></div></div>
  );
  if (!lines.length) return <div className="container"><div className="empty" style={{ padding: '80px 0' }}><h1 className="text-h2">Nothing to check out</h1><Link to="/shop" className="btn btn-primary">Browse the shop</Link></div></div>;

  const pay = () => {
    if (!validate(['card', 'exp', 'cvc'])) return;
    setBusy(true); setPayErr(false);
    setTimeout(() => {
      setBusy(false);
      if (v.card.replace(/\s/g, '').endsWith('0000')) { setPayErr(true); toast('error', 'Payment failed', 'No money was taken. Try another card.'); return; }
      const id = 'ORD-' + (20419 + Math.floor(Math.random() * 90));
      dispatch({ type: 'clear' }); setDone(id);
    }, 1200);
  };
  const applyCode = () => { if (code.trim().toUpperCase() === 'VANTAGE10') { setDiscount(Math.round(subtotal * 10) / 100); setCodeErr(''); } else { setDiscount(0); setCodeErr('That code is not valid. Try VANTAGE10.'); } };
  const steps = ['Delivery', 'Shipping', 'Payment'];
  return (
    <div className="container" style={{ paddingBottom: 32 }}>
      <PageTitle eyebrow="Checkout" title="Checkout" />
      <ol className="step-nav" style={{ listStyle: 'none', padding: 0, margin: '16px 0 24px' }}>
        {steps.map((s, i) => <li key={s} className="row g2"><span className={`avatar`} style={{ width: 28, height: 28, background: step > i + 1 ? 'var(--color-success)' : step === i + 1 ? 'var(--color-accent)' : 'var(--color-bg-subtle)', color: step >= i + 1 ? '#fff' : 'var(--color-text-muted)' }}>{step > i + 1 ? <Icon n="check" s={14} w={2.5} /> : i + 1}</span><b className="text-body-sm" style={{ color: step === i + 1 ? 'var(--color-text-primary)' : 'var(--color-text-muted)' }}>{s}</b>{i < 2 && <span className="muted">/</span>}</li>)}
      </ol>
      <div className="grid" id="co-grid" style={{ gridTemplateColumns: 'minmax(0,1fr) 360px', alignItems: 'start' }}>
        <div className="card stack g6">
          {step === 1 && <>
            <h2 className="text-h4">Delivery details</h2>
            <Input label="Email" type="email" value={v.email} onChange={set('email')} onBlur={blur('email')} error={err.email} placeholder="ayesha@example.com" />
            <Input label="Full name" value={v.name} onChange={set('name')} onBlur={blur('name')} error={err.name} />
            <Input label="Street address" value={v.address} onChange={set('address')} onBlur={blur('address')} error={err.address} />
            <div className="grid grid-2" style={{ gap: 16 }}><Input label="City" value={v.city} onChange={set('city')} onBlur={blur('city')} error={err.city} /><Input label="Postcode" inputMode="numeric" value={v.zip} onChange={set('zip')} onBlur={blur('zip')} error={err.zip} /></div>
            <Select label="Country" value={v.country} onChange={(c) => setV({ ...v, country: c })} options={[{ value: 'pk', label: 'Pakistan' }, { value: 'uk', label: 'United Kingdom' }, { value: 'us', label: 'United States' }, { value: 'ca', label: 'Canada' }, { value: 'sa', label: 'Saudi Arabia' }]} />
            <Button onClick={() => validate(['email', 'name', 'address', 'city', 'zip']) && setStep(2)}>Continue to shipping</Button>
          </>}
          {step === 2 && <>
            <h2 className="text-h4">Shipping method</h2>
            <div className="stack g3">{Object.entries(ship).map(([k, [l, c]]) => <div key={k} className="row between" style={{ border: `1.5px solid ${method === k ? 'var(--color-accent)' : 'var(--color-border-default)'}`, background: method === k ? 'var(--color-accent-tint)' : '#fff', borderRadius: 10, padding: '12px 16px' }}><Radio name="ship" label={l} checked={method === k} onChange={() => setMethod(k)} /><span className="tnum text-body-sm">{c ? fmt(c) : k === 'standard' && subtotal <= 75 ? '$6.00' : 'Free'}</span></div>)}</div>
            <Checkbox label="Gift wrap (+$4.00)" checked={gift} onChange={(e) => setGift(e.target.checked)} />
            <div className="row g3"><Button variant="secondary" onClick={() => setStep(1)}>Back</Button><Button onClick={() => setStep(3)}>Continue to payment</Button></div>
          </>}
          {step === 3 && <>
            <h2 className="text-h4">Payment</h2>
            {payErr && <div className="toast error" style={{ animation: 'none' }} role="alert"><Icon n="alert" s={20} c="#A4200F" /><div className="stack"><b>Payment failed</b><span className="text-body-sm">No money was taken. Try another card.</span></div></div>}
            <Input label="Card number" inputMode="numeric" icon="lock" placeholder="4242 4242 4242 4242" value={v.card} maxLength={19} onChange={(e) => { const d = e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim(); setV({ ...v, card: d }); if (err.card) setErr({ ...err, card: rules.card(d) }); }} onBlur={blur('card')} error={err.card} help="Demo only. Use a card ending 0000 to see a payment error. No card data is stored." />
            <div className="grid grid-2" style={{ gap: 16 }}><Input label="Expiry" placeholder="MM/YY" value={v.exp} onChange={set('exp')} onBlur={blur('exp')} error={err.exp} /><Input label="CVC" inputMode="numeric" value={v.cvc} onChange={set('cvc')} onBlur={blur('cvc')} error={err.cvc} /></div>
            <div className="row g3"><Button variant="secondary" onClick={() => setStep(2)}>Back</Button><Button loading={busy} onClick={pay}>{busy ? 'Processing' : `Pay ${fmt(total)}`}</Button></div>
          </>}
        </div>
        <Summary subtotal={subtotal} shipping={shipCost + (gift ? 4 : 0)} discount={discount}>
          <div className="stack g2">{lines.slice(0, 4).map((l, i) => <div key={i} className="row between text-body-sm"><span className="muted">{l.p.name.split(',')[0]} x{l.qty}</span></div>)}</div>
          <div className="row g2 wrap" style={{ alignItems: 'flex-start' }}><div style={{ flex: 1 }}><Input aria-label="Promo code" placeholder="Promo code" value={code} onChange={(e) => setCode(e.target.value)} error={codeErr} /></div><Button variant="secondary" style={{ height: 46 }} onClick={applyCode}>Apply</Button></div>
          {discount > 0 && <span className="badge success">VANTAGE10 applied</span>}
        </Summary>
      </div>
      <style>{`@media(max-width:1023px){#co-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
