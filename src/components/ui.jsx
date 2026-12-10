import { useState, useRef, useEffect } from 'react';
import { fmt } from '../data/products.js';

const P = {
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  search: 'M16 16l5 5|c11,11,6',
  cart: 'M3 4h2l2 11h11l2-8H6|c9,20,1.2|c17,20,1.2',
  plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', x: 'M6 6l12 12M18 6L6 18',
  chevron: 'M6 9l6 6 6-6', check: 'M5 12l5 5 9-10', arrow: 'M5 12h14M13 6l6 6-6 6',
  star: 'M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 17l-5.6 3 1.3-6.2L3 9.5l6.3-.7z',
  upload: 'M12 16V5M7 10l5-5 5 5M5 20h14', file: 'M7 3h7l4 4v14H7zM14 3v4h4',
  alert: 'M12 3l10 18H2zM12 10v5M12 18v.5', bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', sparkle: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', box: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
  users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 0 1 0 6M18 15c2 .5 3 2.5 3 5',
  chart: 'M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8', doc: 'M7 3h7l4 4v14H7zM10 12h5M10 16h5', gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .5-1.5-1.5.5-2-3-1-1 2h-2l-1-2-3 1 .5 2L6 8.5 4 8l-1 3 2 1v2l-2 1 1 3 2-.5L7.5 19l-.5 2 3 1 1-2h2l1 2 3-1-.5-2 1.5-1.5 2 .5 1-3-2-1z',
  menu: 'M4 7h16M4 12h16M4 17h16', send: 'M4 12l16-8-6 16-3-7z', stop: 'M7 7h10v10H7z', camera: 'M4 8h4l2-3h4l2 3h4v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  zoom: 'M16 16l5 5|c11,11,6', filter: 'M4 6h16M7 12h10M10 18h4', lock: 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', thumbUp: 'M7 11v9H3v-9zM7 11l4-8c2 0 3 1 3 3l-.5 3H20l-1.5 8H7',
  thumbDown: 'M7 13V4H3v9zM7 13l4 8c2 0 3-1 3-3l-.5-3H20l-1.5-8H7', hanger: 'M12 6a2 2 0 1 0-2-2M12 6v3l9 6H3l9-6', truck: 'M3 6h11v10H3zM14 9h4l3 3v4h-7M7 18.5a1.5 1.5 0 1 0 0-.01M17 18.5a1.5 1.5 0 1 0 0-.01',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  chat: 'M4 5h16v11H9l-5 4z', pulse: 'M3 12h4l3-8 4 16 3-8h4', refresh: 'M20 11a8 8 0 1 0-2 6M20 4v7h-7',
};

export function Icon({ n, s = 20, c = 'currentColor', fill = 'none', w = 1.8, style }) {
  const parts = P[n].split('|');
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none', ...style }}>
      {parts.map((d, i) => {
        if (d.startsWith('c')) { const [cx, cy, r] = d.slice(1).split(','); return <circle key={i} cx={cx} cy={cy} r={r} />; }
        return <path key={i} d={d} />;
      })}
    </svg>
  );
}

export const AITag = () => <span className="badge ai">AI</span>;
export const Badge = ({ kind = '', children }) => <span className={`badge ${kind}`}>{children}</span>;
export const StatusBadge = ({ status }) => <span className={`badge ${status}`}>{status[0].toUpperCase() + status.slice(1)}</span>;
export const SampleTag = ({ text = 'Sample data' }) => <span className="badge sample">{text}</span>;

export function Button({ variant = 'primary', size, block, loading, icon, children, className = '', ...p }) {
  return (
    <button className={`btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${block ? 'btn-block' : ''} ${className}`} disabled={p.disabled || loading} {...p}>
      {loading ? <span className="step-dot" style={{ width: 16, height: 16, borderColor: 'currentColor', borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }} /> : icon && <Icon n={icon} s={18} />}
      {children}
    </button>
  );
}

export function Stars({ value, size = 16 }) {
  return (
    <span className="row" style={{ gap: 2 }} aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon key={i} n="star" s={size} c="#B85200" w={1.6} fill={i <= Math.round(value) ? '#B85200' : 'none'} />
      ))}
    </span>
  );
}
export function Rating({ value, reviews, mode = 'display', onChange }) {
  const [hover, setHover] = useState(0);
  if (mode === 'input') {
    const shown = hover || value;
    return (
      <span className="row" style={{ gap: 2 }} role="radiogroup" aria-label="Your rating" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((i) => (
          <button key={i} type="button" className="icon-btn" style={{ width: 32, height: 32 }} role="radio" aria-checked={value === i} aria-label={`${i} stars`} onMouseEnter={() => setHover(i)} onClick={() => onChange?.(i)}>
            <Icon n="star" s={24} c="#B85200" w={1.6} fill={i <= shown ? '#B85200' : 'none'} />
          </button>
        ))}
      </span>
    );
  }
  return (
    <span className="row wrap" style={{ gap: 6 }}>
      <Stars value={value} />
      <span style={{ font: '600 13px var(--font-sans)' }}>{value.toFixed(1)}</span>
      {reviews != null && <span className="muted" style={{ font: '400 13px var(--font-sans)' }}>({reviews})</span>}
    </span>
  );
}

export function Price({ p, size = 22, type }) {
  const t = type || (p.sale ? 'sale' : 'reg');
  if (t === 'sale') {
    return (
      <span className="row wrap" style={{ gap: 10 }}>
        <span className="tnum" style={{ font: `600 ${size}px var(--font-sans)` }}>{fmt(p.sale)}</span>
        <span className="muted tnum" style={{ textDecoration: 'line-through', font: '400 15px var(--font-sans)' }}>{fmt(p.price)}</span>
        <Badge kind="accent">Save {Math.round((1 - p.sale / p.price) * 100)}%</Badge>
      </span>
    );
  }
  return <span className="tnum" style={{ font: `600 ${size}px var(--font-sans)` }}>{fmt(p.price)}</span>;
}

export function Field({ label, error, help, children, htmlFor }) {
  return (
    <div className="field">
      {label && <label htmlFor={htmlFor}>{label}</label>}
      {children}
      {error ? <span className="err-text" role="alert">{error}</span> : help ? <span className="help">{help}</span> : null}
    </div>
  );
}
export function Input({ label, error, help, icon, id, disabled, ...p }) {
  const iid = id || 'in-' + (label || p.name || '').replace(/\W+/g, '-').toLowerCase();
  return (
    <Field label={label} error={error} help={help} htmlFor={iid}>
      <div className={`input ${error ? 'error' : ''} ${disabled ? 'disabled' : ''}`}>
        {icon && <Icon n={icon} s={18} c="var(--color-text-muted)" />}
        <input id={iid} disabled={disabled} aria-invalid={!!error} {...p} />
      </div>
    </Field>
  );
}

export function Select({ label, value, options, onChange, prefix = '' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h); return () => document.removeEventListener('mousedown', h);
  }, []);
  const cur = options.find((o) => o.value === value) || options[0];
  return (
    <Field label={label}>
      <div className="select" ref={ref} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
        <button type="button" className={`select-btn ${open ? 'open' : ''}`} aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span>{prefix}{cur.label}</span><Icon n="chevron" s={18} />
        </button>
        {open && (
          <div className="select-menu" role="listbox">
            {options.map((o) => (
              <button key={o.value} type="button" role="option" aria-selected={o.value === value} className={o.value === value ? 'sel' : ''} onClick={() => { onChange(o.value); setOpen(false); }}>
                {o.label}{o.value === value && <Icon n="check" s={16} />}
              </button>
            ))}
          </div>
        )}
      </div>
    </Field>
  );
}

export const Checkbox = ({ label, ...p }) => (
  <label className={`check ${p.disabled ? 'disabled' : ''}`}><input type="checkbox" {...p} />{label}</label>
);
export const Radio = ({ label, ...p }) => (
  <label className={`check ${p.disabled ? 'disabled' : ''}`}><input type="radio" {...p} />{label}</label>
);

export function RangeSlider({ label, min = 0, max = 200, value, onChange, prefix = '$' }) {
  const [lo, hi] = value;
  const pct = (v) => ((v - min) / (max - min)) * 100;
  return (
    <div className="field">
      <div className="row between"><span className="label">{label}</span><span className="tnum" style={{ font: '600 13px var(--font-sans)', color: 'var(--color-accent)' }}>{prefix}{lo} to {prefix}{hi}</span></div>
      <div className="range">
        <div className="track" /><div className="fill" style={{ left: pct(lo) + '%', right: 100 - pct(hi) + '%' }} />
        <input type="range" min={min} max={max} value={lo} aria-label={`${label} minimum`} onChange={(e) => onChange([Math.min(+e.target.value, hi - 1), hi])} />
        <input type="range" min={min} max={max} value={hi} aria-label={`${label} maximum`} onChange={(e) => onChange([lo, Math.max(+e.target.value, lo + 1)])} />
      </div>
      <div className="row between muted" style={{ font: '400 12px var(--font-sans)' }}><span>{prefix}{min}</span><span>{prefix}{max}</span></div>
    </div>
  );
}

export function Upload({ onDone, label = 'Drag a photo here or choose a file' }) {
  const [st, setSt] = useState({ s: 'empty' });
  const inp = useRef();
  const timer = useRef();
  useEffect(() => () => clearInterval(timer.current), []);
  const start = (f) => {
    if (!f) return;
    if (f.size > 10 * 1024 * 1024) return setSt({ s: 'err', msg: 'File is larger than 10 MB. Choose a smaller one.' });
    if (!/^image\/(jpeg|png)$/.test(f.type)) return setSt({ s: 'err', msg: 'Only JPG or PNG files are supported.' });
    let n = 0; setSt({ s: 'busy', name: f.name, n });
    timer.current = setInterval(() => {
      n += 16;
      if (n >= 100) { clearInterval(timer.current); setSt({ s: 'ok', name: f.name, size: (f.size / 1048576).toFixed(1) + ' MB' }); onDone?.(f); }
      else setSt({ s: 'busy', name: f.name, n });
    }, 160);
  };
  const cls = { empty: '', drag: 'drag', busy: '', ok: 'ok', err: 'err' }[st.s];
  return (
    <div className={`upload ${cls}`} role="button" tabIndex={0}
      onClick={() => inp.current.click()} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inp.current.click()}
      onDragOver={(e) => { e.preventDefault(); setSt({ s: 'drag' }); }} onDragLeave={() => setSt({ s: 'empty' })}
      onDrop={(e) => { e.preventDefault(); start(e.dataTransfer.files[0]); }}>
      <input ref={inp} type="file" accept="image/png,image/jpeg" className="sr" tabIndex={-1} onChange={(e) => start(e.target.files[0])} />
      {st.s === 'empty' && <><Icon n="upload" s={26} /><b>{label}</b><span className="muted text-caption">JPG or PNG, up to 10 MB</span></>}
      {st.s === 'drag' && <><Icon n="upload" s={26} c="var(--color-accent)" /><b>Drop to upload</b><span className="muted text-caption">Release the file to start</span></>}
      {st.s === 'busy' && <><Icon n="file" s={26} /><b>{st.name}, {st.n}%</b><div className="progress"><i style={{ width: st.n + '%' }} /></div><span className="muted text-caption">Uploading</span></>}
      {st.s === 'ok' && <><Icon n="check" s={26} c="var(--color-success)" /><b>{st.name} uploaded</b><span className="muted text-caption">{st.size}. Click to replace</span></>}
      {st.s === 'err' && <><Icon n="alert" s={26} c="var(--color-danger)" /><b style={{ color: 'var(--color-danger)' }}>Upload failed</b><span className="text-caption">{st.msg}</span></>}
    </div>
  );
}

export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((t) => <button key={t.id} role="tab" aria-selected={value === t.id} className={value === t.id ? 'on' : ''} onClick={() => onChange(t.id)}>{t.label}</button>)}
    </div>
  );
}
export const PageTitle = ({ eyebrow, title, sub, children }) => (
  <div className="stack g3" style={{ padding: '40px 0 8px' }}>
    {eyebrow && <span className="text-overline">{eyebrow}</span>}
    <div className="row between wrap g4"><h1 className="text-h1">{title}</h1>{children}</div>
    {sub && <p className="text-body-lg muted" style={{ margin: 0, maxWidth: 720 }}>{sub}</p>}
  </div>
);
