import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Input, Button, Checkbox, Icon, AITag } from '../components/ui.jsx';
import { useStore } from '../context/Store.jsx';

const email = (v) => (/^\S+@\S+\.\S+$/.test(v) ? '' : 'Enter a valid email address.');
function Shell({ title, sub, children, foot }) {
  return (
    <div className="auth">
      <div className="auth-side"><span className="text-overline">Vantage</span><h2 className="text-h2">Shop with intent, not endless scrolling</h2><p className="text-body-lg muted" style={{ margin: 0 }}>Save your style, wishlist and orders. AI picks get better with every purchase.</p><div className="row g2"><AITag /><span className="text-body-sm">Blue means AI made this</span></div></div>
      <div className="auth-form"><h1 className="text-h3">{title}</h1><p className="muted" style={{ margin: 0 }}>{sub}</p>{children}<span className="text-body-sm muted">{foot}</span></div>
    </div>
  );
}
export function Login() {
  const { dispatch, toast } = useStore(); const nav = useNavigate();
  const [v, setV] = useState({ email: '', pw: '' }); const [e, setE] = useState({}); const [busy, setBusy] = useState(false);
  const submit = (ev) => {
    ev.preventDefault();
    const er = { email: email(v.email), pw: v.pw.length >= 8 ? '' : 'Password must have at least 8 characters.' }; setE(er);
    if (er.email || er.pw) return;
    setBusy(true); setTimeout(() => { dispatch({ type: 'login', user: { name: v.email.split('@')[0].replace(/^./, (c) => c.toUpperCase()), email: v.email } }); toast('success', 'Welcome back'); nav('/'); }, 600);
  };
  return (
    <Shell title="Log in" sub="Welcome back. Any email and an 8+ character password works in this demo." foot={<>New here? <Link to="/register" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Create account</Link></>}>
      <form className="stack g4" onSubmit={submit} noValidate>
        <Input label="Email" type="email" autoComplete="email" value={v.email} onChange={(x) => setV({ ...v, email: x.target.value })} error={e.email} placeholder="ayesha@example.com" />
        <Input label="Password" type="password" autoComplete="current-password" value={v.pw} onChange={(x) => setV({ ...v, pw: x.target.value })} error={e.pw} />
        <Checkbox label="Keep me signed in" defaultChecked />
        <Button loading={busy}>Log in</Button>
      </form>
    </Shell>
  );
}
export function Register() {
  const { dispatch, toast } = useStore(); const nav = useNavigate();
  const [v, setV] = useState({ name: '', email: '', pw: '', terms: false }); const [e, setE] = useState({});
  const submit = (ev) => {
    ev.preventDefault();
    const er = { name: v.name.trim().length > 1 ? '' : 'Enter your name.', email: email(v.email), pw: /^(?=.*\d).{8,}$/.test(v.pw) ? '' : 'Use 8+ characters with at least one number.', terms: v.terms ? '' : 'Please accept the terms.' }; setE(er);
    if (Object.values(er).some(Boolean)) return;
    dispatch({ type: 'login', user: { name: v.name.split(' ')[0], email: v.email } }); toast('success', 'Account created'); nav('/');
  };
  const strength = [/.{8,}/, /\d/, /[A-Z]/, /\W/].filter((r) => r.test(v.pw)).length;
  return (
    <Shell title="Create account" sub="Get early access to new drops and AI picks." foot={<>Already have an account? <Link to="/login" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Log in</Link></>}>
      <form className="stack g4" onSubmit={submit} noValidate>
        <Input label="Full name" value={v.name} onChange={(x) => setV({ ...v, name: x.target.value })} error={e.name} />
        <Input label="Email" type="email" value={v.email} onChange={(x) => setV({ ...v, email: x.target.value })} error={e.email} />
        <div className="stack g2"><Input label="Password" type="password" value={v.pw} onChange={(x) => setV({ ...v, pw: x.target.value })} error={e.pw} />
          <div className="row g2" aria-label={`Password strength ${strength} of 4`}>{[1, 2, 3, 4].map((i) => <i key={i} style={{ flex: 1, height: 4, borderRadius: 4, background: i <= strength ? ['', '#A4200F', '#B85200', '#0B7A7A', '#0F6A3F'][strength] : 'var(--color-border-default)' }} />)}</div></div>
        <div className="stack g2"><Checkbox label="I accept the terms and privacy policy" checked={v.terms} onChange={(x) => setV({ ...v, terms: x.target.checked })} />{e.terms && <span className="err-text" role="alert">{e.terms}</span>}</div>
        <Button>Create account</Button>
      </form>
    </Shell>
  );
}
