import { useState, useEffect, useRef } from 'react';
import { AnalyticsCard, LineChart } from '../components/dash.jsx';
import { Badge, Button, SampleTag, Tabs } from '../components/ui.jsx';

const routes = ['POST /api/ai/recommend', 'GET /api/products', 'GET /api/cart', 'POST /api/checkout', 'GET /api/search'];
const codes = [[200, 'OK'], [200, 'OK'], [200, 'OK'], [201, 'Created'], [429, 'Too Many'], [500, 'Error']];
const services = [['Catalog service', 'ok'], ['AI recommender', 'ok'], ['Payments', 'ok'], ['Search index', 'warn'], ['Image storage', 'ok']];

export default function Observatory() {
  const [running, setRunning] = useState(true);
  const [logs, setLogs] = useState([]);
  const [lat, setLat] = useState(Array.from({ length: 20 }, () => 120 + Math.random() * 60));
  const [filter, setFilter] = useState('all');
  const n = useRef(0);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      const [c, m] = codes[Math.floor(Math.random() * codes.length)]; const ms = Math.round(90 + Math.random() * 200);
      setLogs((l) => [{ id: n.current++, time: new Date().toLocaleTimeString('en-GB'), route: routes[Math.floor(Math.random() * routes.length)], c, m, ms }, ...l].slice(0, 60));
      setLat((a) => [...a.slice(1), ms]);
    }, 1100);
    return () => clearInterval(t);
  }, [running]);
  const shown = logs.filter((l) => filter === 'all' || (filter === 'errors' ? l.c >= 400 : l.c < 400));
  const errs = logs.filter((l) => l.c >= 400).length;
  const avg = lat.reduce((a, b) => a + b, 0) / lat.length;
  return (
    <div className="container" style={{ padding: '40px var(--page-margin) 32px' }}>
      <div className="stack g3"><span className="text-overline">System observatory</span>
        <div className="row between wrap g3"><h1 className="text-h1">Live system observatory</h1><div className="row g3"><Badge kind="warning">Simulated</Badge><span className="row g2 text-body-sm"><i className="dot-live" style={{ background: running ? undefined : '#9A9A93', animation: running ? undefined : 'none' }} />{running ? 'Streaming' : 'Paused'}</span><Button variant="secondary" size="sm" onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Resume'}</Button></div></div>
        <p className="muted text-body-lg" style={{ margin: 0, maxWidth: 720 }}>Everything on this page is generated locally in your browser. No server is monitored.</p></div>
      <div className="grid grid-4" style={{ margin: '24px 0' }}>
        <AnalyticsCard label="Avg latency" value={Math.round(avg) + ' ms'} delta="-4%" spark={lat.slice(-10)} sample="Simulated" />
        <AnalyticsCard label="Requests logged" value={String(logs.length)} delta="+live" spark={[1, 2, 3, 4, 5, 6]} sample="Simulated" />
        <AnalyticsCard label="Errors" value={String(errs)} delta={errs ? '+' + errs : '0'} up={!errs} spark={[1, 1, 2, 1, 2, errs || 1]} sample="Simulated" />
        <AnalyticsCard label="Uptime" value="99.97%" delta="+0.01%" spark={[3, 3, 3, 4, 4, 4]} sample="Simulated" />
      </div>
      <div className="grid" id="ob" style={{ gridTemplateColumns: 'minmax(0,1fr) 320px', alignItems: 'start' }}>
        <div className="stack g4"><div className="card stack g3"><div className="row between"><b>Latency, last 20 requests</b><SampleTag text="Simulated" /></div><LineChart labels={['-20', '-15', '-10', '-5', 'now']} series={[{ name: 'ms', data: lat }]} /></div>
          <div className="stack g3"><div className="row between wrap g3"><b>Request log</b><div className="seg">{['all', 'ok', 'errors'].map((f) => <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>{f[0].toUpperCase() + f.slice(1)}</button>)}</div></div>
            <div className="logbox" role="log" aria-live="off">{shown.length ? shown.map((l) => <div key={l.id}><span style={{ color: '#9A9A93' }}>{l.time}</span> <span className={l.c < 400 ? 'ok' : 'er'}>{l.c} {l.m}</span> {l.ms}ms {l.route}</div>) : <span style={{ color: '#9A9A93' }}>Waiting for requests...</span>}</div></div></div>
        <div className="card stack g4"><b>Services</b>{services.map(([n, s]) => <div key={n} className="row between"><span className="text-body-sm">{n}</span><Badge kind={s === 'ok' ? 'success' : 'warning'}>{s === 'ok' ? 'Healthy' : 'Degraded'}</Badge></div>)}<SampleTag text="Simulated" /></div>
      </div>
      <style>{`@media(max-width:1023px){#ob{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
