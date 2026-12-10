import { useState, useMemo } from 'react';
import { Icon, StatusBadge, SampleTag, Button } from './ui.jsx';
import { useStore } from '../context/Store.jsx';

export function Spark({ data, color = '#2D5BFF', w = 120, h = 40 }) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - 4 - ((v - min) / (max - min || 1)) * (h - 8)}`).join(' ');
  return <svg width={w} height={h} aria-hidden="true"><polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function AnalyticsCard({ label, value, delta, up = true, spark, sample = 'Sample data', color }) {
  return (
    <div className="kpi">
      <span className="muted text-body-sm">{label}</span>
      <div className="row between g3"><span className="tnum" style={{ font: '600 28px/34px var(--font-sans)', letterSpacing: '-0.015em' }}>{value}</span>{spark && <Spark data={spark} color={color || (up ? '#2D5BFF' : '#A4200F')} />}</div>
      <div className="row wrap g2"><span className={`trend ${up ? 'up' : 'down'}`}>{delta}</span><span className="muted text-caption">vs last month</span></div>
      {sample && <div><SampleTag text={sample} /></div>}
    </div>
  );
}

export function BarChart({ data, title, unit = 'k', sample = 'Sample data' }) {
  const [table, setTable] = useState(false);
  const max = 60;
  const csv = () => {
    const blob = new Blob(['Month,Value\n' + data.map((d) => `${d.m},${d.v}`).join('\n')], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'revenue.csv'; a.click();
  };
  return (
    <div className="card flat stack g4">
      <div className="row between wrap g3"><b className="text-body" style={{ fontWeight: 600 }}>{title}</b><div className="row g2"><SampleTag text={sample} /><Button variant="ghost" size="sm" onClick={() => setTable(!table)}>{table ? 'Chart view' : 'Table view'}</Button><Button variant="ghost" size="sm" onClick={csv}>CSV</Button></div></div>
      {table ? (
        <table className="table" style={{ minWidth: 0 }}><thead><tr><th>Month</th><th>Revenue</th></tr></thead><tbody>{data.map((d) => <tr key={d.m}><td>{d.m}</td><td className="tnum">${d.v}{unit}</td></tr>)}</tbody></table>
      ) : (
        <div>
          <div className="bars" role="img" aria-label={title}>
            {[20, 40, 60].map((g) => <div key={g} className="gridline" style={{ bottom: `${(g / max) * 100}%` }}><span>${g}{unit}</span></div>)}
            {data.map((d, i) => <div key={d.m} className={`bar ${i === data.length - 1 ? 'last' : ''}`} data-v={`$${d.v}${unit}`} style={{ height: `${(d.v / max) * 100}%` }} />)}
          </div>
          <div className="row" style={{ paddingLeft: 44, gap: 12 }}>{data.map((d) => <span key={d.m} className="muted text-caption" style={{ flex: 1, textAlign: 'center', paddingTop: 6 }}>{d.m}</span>)}</div>
        </div>
      )}
    </div>
  );
}

export function LineChart({ series, labels, height = 180 }) {
  const w = 600, h = height, max = Math.max(...series.flatMap((s) => s.data)) * 1.1;
  const colors = ['#2D5BFF', '#B85200', '#0B7A7A', '#6B46C1', '#5C5E62'];
  return (
    <div className="stack g2">
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" role="img" aria-label="Line chart" preserveAspectRatio="none" style={{ height }}>
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="#DEDED7" strokeDasharray="4 4" />)}
        {series.map((s, si) => <polyline key={s.name} fill="none" stroke={colors[si]} strokeWidth="2.5" strokeLinejoin="round" points={s.data.map((v, i) => `${(i / (s.data.length - 1)) * w},${h - (v / max) * h}`).join(' ')} />)}
      </svg>
      <div className="row between muted text-caption">{labels.map((l) => <span key={l}>{l}</span>)}</div>
      <div className="row wrap g4">{series.map((s, i) => <span key={s.name} className="row g2 text-caption"><i style={{ width: 10, height: 10, borderRadius: 3, background: colors[i] }} />{s.name}</span>)}</div>
    </div>
  );
}

export function DataTable({ columns, rows, onView, caption }) {
  const [sort, setSort] = useState({ k: null, dir: 1 });
  const [sel, setSel] = useState(null);
  const sorted = useMemo(() => {
    if (!sort.k) return rows;
    return [...rows].sort((a, b) => (a[sort.k] > b[sort.k] ? 1 : -1) * sort.dir);
  }, [rows, sort]);
  if (!rows.length) return <div className="empty card"><b>No results</b><span className="muted">Try changing your filters.</span></div>;
  return (
    <div className="table-wrap">
      <table className="table">
        <thead><tr>{columns.map((c) => <th key={c.k}><button onClick={() => setSort({ k: c.k, dir: sort.k === c.k ? -sort.dir : 1 })} aria-label={`Sort by ${c.label}`}>{c.label}{sort.k === c.k && <Icon n="chevron" s={12} style={{ transform: sort.dir > 0 ? 'none' : 'rotate(180deg)' }} />}</button></th>)}<th /></tr></thead>
        <tbody>
          {sorted.map((r) => (
            <tr key={r.id} className={sel === r.id ? 'sel' : ''} onClick={() => setSel(r.id)} aria-selected={sel === r.id}>
              {columns.map((c) => <td key={c.k} className={c.mono ? 'mono' : c.num ? 'tnum' : ''}>{c.render ? c.render(r) : r[c.k]}</td>)}
              <td style={{ textAlign: 'right' }}><button className="btn btn-ghost btn-sm" onClick={(e) => { e.stopPropagation(); onView?.(r); }}>View</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {caption && <div className="muted text-caption" style={{ padding: '10px 16px' }}>{caption}</div>}
    </div>
  );
}
export const orderColumns = [
  { k: 'id', label: 'Order', mono: true }, { k: 'customer', label: 'Customer' },
  { k: 'total', label: 'Total', num: true, render: (r) => '$' + r.total.toFixed(2) },
  { k: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
];

const tones = {
  success: { icon: 'check', color: '#0F6A3F' }, error: { icon: 'alert', color: '#A4200F' }, info: { icon: 'bell', color: '#1736B0' },
};
export function Notification({ type = 'info', title, text, onClose }) {
  return (
    <div className={`toast ${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <Icon n={tones[type].icon} s={20} c={tones[type].color} />
      <div className="stack grow" style={{ gap: 2 }}><b>{title}</b>{text && <span style={{ font: '400 13px var(--font-sans)' }}>{text}</span>}</div>
      {onClose && <button aria-label="Dismiss" onClick={onClose}><Icon n="x" s={16} c="var(--color-text-muted)" /></button>}
    </div>
  );
}
export function Toasts() {
  const { toasts, dismiss } = useStore();
  return <div className="toast-wrap" aria-live="polite">{toasts.map((t) => <Notification key={t.id} {...t} onClose={() => dismiss(t.id)} />)}</div>;
}

export function ActivityTimeline({ items, title = 'Recent activity', tag = 'Simulated' }) {
  return (
    <div className="card flat stack g4">
      <div className="row between"><b>{title}</b><SampleTag text={tag} /></div>
      <div className="timeline">{items.map((a, i) => (
        <div key={i} className="tl-item"><span className="tl-dot" style={{ background: a.c }} /><div className="stack"><b className="text-body-sm">{a.t}</b><span className="muted text-caption">{a.when}</span></div></div>
      ))}</div>
    </div>
  );
}
