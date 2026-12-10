import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react';

export const webglOk = (() => { let ok; return () => { if (ok === undefined) { try { const c = document.createElement('canvas'); ok = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { ok = false; } } return ok; }; })();

// Static fallback picture (used when WebGL or a model fails).
const fallbackSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9aa6ff"/><stop offset="1" stop-color="#5a6cf0"/></linearGradient></defs><ellipse cx="100" cy="162" rx="54" ry="9" fill="#15171a" opacity=".12"/><path d="M100 36l56 30v62l-56 30-56-30V66z" fill="url(#a)"/><path d="M100 36l56 30-56 30-56-30z" fill="#fff" opacity=".28"/><path d="M100 96v62" stroke="#fff" opacity=".35" stroke-width="3"/></svg>');

/** Product picture: a one-time 3D render (static image). The 3D code loads lazily when the card nears the screen. */
export function ProductImage({ p, view = 0, size = 400, className = '', style }) {
  const ref = useRef(null); const [src, setSrc] = useState(null); const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (!('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { rootMargin: '200px' });
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen) return; let live = true;
    if (!webglOk()) { setSrc(fallbackSvg); return; }
    import('../3d/snapshots.js').then((m) => m.snapshot(p.id, view, size)).then((u) => live && setSrc(u || fallbackSvg)).catch(() => live && setSrc(fallbackSvg));
    return () => { live = false; };
  }, [seen, p.id, view, size]);
  return (
    <span ref={ref} className={`pimg ${src ? 'ready' : 'skel'} ${className}`} style={style}>
      {src && <img src={src} alt={`${p.name}, 3D render`} draggable="false" decoding="async" />}
    </span>
  );
}

class Boundary extends Component {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  componentDidCatch() {}
  render() { return this.state.bad ? this.props.fallback : this.props.children; }
}

const Viewer3D = lazy(() => import('../3d/Viewer3D.jsx'));

/** Live, interactive 3D viewer with Suspense loading state and static fallback. */
export function ProductViewer({ p, view = 0, zoomed = false }) {
  const [ready, setReady] = useState(false);
  const still = <div style={{ position: 'absolute', inset: 0 }}><ProductImage p={p} size={600} className="fill" /></div>;
  if (!webglOk()) return still;
  return (
    <Boundary fallback={still}>
      <Suspense fallback={still}>
        {!ready && still}
        <Viewer3D id={p.id} view={view} zoomed={zoomed} onReady={() => setReady(true)} />
      </Suspense>
    </Boundary>
  );
}
