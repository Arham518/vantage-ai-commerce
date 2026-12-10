// Procedural 3D product models built from three.js geometry (no external files).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const M = (color, { r = 0.6, m = 0, ...rest } = {}) => new THREE.MeshStandardMaterial({ color, roughness: r, metalness: m, ...rest });
const mesh = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0]) => { const o = new THREE.Mesh(geo, mat); o.position.set(...pos); o.rotation.set(...rot); return o; };
const rbox = (w, h, d, rad = 0.03, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(rad, w / 2.01, h / 2.01, d / 2.01));
const cyl = (rt, rb, h, seg = 40, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
function tube(a, b, r, mat, seg = 16) {
  const d = new THREE.Vector3().subVectors(b, a); const len = d.length();
  const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
  o.position.copy(a).addScaledVector(d, 0.5);
  o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  return o;
}
function canvasTex(draw, w = 128, h = 128, rep = [4, 4]) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const weave = (base, line, rep) => canvasTex((g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = line; g.globalAlpha = 0.35; g.lineWidth = 2; for (let i = 0; i < w; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, 128, 128, rep);
const grain = (base, line, rep) => canvasTex((g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = line; g.globalAlpha = 0.25; for (let i = 0; i < 40; i++) { g.lineWidth = 1 + Math.random() * 2; const y = Math.random() * h; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 6, w * 0.6, y - 6, w, y + 2); g.stroke(); } }, 256, 128, rep);
const meshTex = (rep) => canvasTex((g, w, h) => { g.fillStyle = '#4a4e55'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2d33'; for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { g.beginPath(); g.arc(x + 4, y + 4, 2.2, 0, 7); g.fill(); } }, 128, 128, rep);

// Smooth a closed polygon (Chaikin) so garments look soft.
function chaikin(pts, n = 2) {
  for (let k = 0; k < n; k++) { const out = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; out.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } pts = out; }
  return pts;
}
function garment(left, depth, mat, smooth = 2, mid = null) {
  const full = [...left, ...(mid ? [mid] : []), ...left.slice(1).map(([x, y]) => [-x, y]).reverse()];
  const s = new THREE.Shape(chaikin(full, smooth).map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.07, bevelSegments: 4, curveSegments: 8 });
  g.translate(0, 0, -depth / 2);
  return new THREE.Mesh(g, mat);
}

/* ---------- builders (each returns a THREE.Group) ---------- */
const builders = {
  // p1 Linen overshirt
  p1() {
    const g = new THREE.Group(); const lin = M('#cdb98f', { r: 0.95, map: weave('#cdb98f', '#a08c60', [6, 6]) });
    g.add(garment([[0, 1.36], [-0.2, 1.42], [-0.55, 1.3], [-1.28, 0.5], [-1.14, 0.3], [-0.58, 0.78], [-0.56, 0]], 0.2, lin));
    const dark = M('#b3a074', { r: 0.95 });
    g.add(mesh(rbox(0.1, 1.3, 0.06, 0.02), dark, [0, 0.68, 0.17]));
    for (let i = 0; i < 5; i++) g.add(mesh(cyl(0.04, 0.04, 0.03, 20), M('#5b4a33', { r: 0.4 }), [0, 1.15 - i * 0.24, 0.21], [Math.PI / 2, 0, 0]));
    const col = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0.32, 0.02), new THREE.Vector2(0.02, 0.24)]);
    const cg = new THREE.ExtrudeGeometry(col, { depth: 0.04, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.02, bevelSegments: 2 });
    const colMat = M('#cdb98f', { r: 0.95, map: weave('#cdb98f', '#a08c60', [3, 3]), side: THREE.DoubleSide });
    const c1 = mesh(cg, colMat, [-0.3, 1.2, 0.13], [0.4, 0, 0.1]); const c2 = mesh(cg, colMat, [0.3, 1.2, 0.13], [0.4, 0, -0.1]); c2.scale.x = -1;
    g.add(c1, c2);
    g.add(mesh(rbox(0.3, 0.3, 0.05, 0.02), dark, [-0.32, 0.5, 0.17]), mesh(rbox(0.3, 0.3, 0.05, 0.02), dark, [0.32, 0.5, 0.17]));
    return g;
  },
  // p2 Brass desk lamp
  p2() {
    const g = new THREE.Group(); const brass = M('#b8913f', { m: 0.9, r: 0.28 });
    g.add(mesh(cyl(0.42, 0.46, 0.09, 56), brass, [0, 0.045, 0]));
    const a = V(0, 0.09, 0), b = V(-0.05, 1.05, 0), c = V(0.55, 1.5, 0);
    g.add(tube(a, b, 0.03, brass), mesh(new THREE.SphereGeometry(0.06, 24, 16), brass, [b.x, b.y, 0]), tube(b, c, 0.025, brass), mesh(new THREE.SphereGeometry(0.05, 24, 16), brass, [c.x, c.y, 0]));
    const shade = new THREE.Group(); const open = cyl(0.1, 0.4, 0.45, 56, true);
    shade.add(mesh(open, M('#b8913f', { m: 0.9, r: 0.3, side: THREE.DoubleSide })));
    shade.add(mesh(new THREE.SphereGeometry(0.12, 24, 16), M('#fff3c9', { emissive: '#ffd27a', emissiveIntensity: 1.4 }), [0, -0.12, 0]));
    shade.position.set(c.x + 0.12, c.y - 0.2, 0); shade.rotation.z = -0.35; g.add(shade);
    return g;
  },
  // p3 Studio steel lamp
  p3() {
    const g = new THREE.Group(); const steel = M('#b9c0c9', { m: 1, r: 0.22 }); const dark = M('#2d3136', { m: 0.6, r: 0.4 });
    g.add(mesh(cyl(0.5, 0.52, 0.14, 56), steel, [0, 0.07, 0]), mesh(cyl(0.3, 0.3, 0.02, 40), dark, [0, 0.15, 0]));
    g.add(tube(V(0, 0.14, 0), V(0, 1.35, 0), 0.04, steel), tube(V(0, 1.35, 0), V(0.62, 1.35, 0), 0.04, steel));
    g.add(mesh(cyl(0.38, 0.38, 0.07, 56), dark, [0.8, 1.32, 0]), mesh(cyl(0.3, 0.3, 0.02, 56), M('#ffffff', { emissive: '#f4fbff', emissiveIntensity: 1.3 }), [0.8, 1.285, 0]), mesh(cyl(0.05, 0.05, 0.12, 20), steel, [0.8, 1.4, 0]));
    return g;
  },
  // p4 Basic LED lamp
  p4() {
    const g = new THREE.Group(); const w = M('#f2f3f4', { r: 0.35 }); const grey = M('#c9ccd0', { r: 0.4 });
    g.add(mesh(cyl(0.34, 0.36, 0.07, 48), w, [0, 0.035, 0]), mesh(cyl(0.05, 0.05, 0.02, 20), M('#3aa0ff', { emissive: '#3aa0ff', emissiveIntensity: 0.9 }), [0.2, 0.08, 0.1]));
    g.add(tube(V(0, 0.06, 0), V(0, 1.0, 0), 0.04, w), mesh(new THREE.SphereGeometry(0.06, 20, 16), grey, [0, 1.0, 0]), tube(V(0, 1.0, 0), V(0.5, 1.25, 0), 0.04, w));
    g.add(mesh(rbox(0.8, 0.09, 0.2, 0.04), w, [0.82, 1.28, 0], [0, 0, -0.12]), mesh(rbox(0.7, 0.012, 0.13, 0.005), M('#ffffff', { emissive: '#eaf6ff', emissiveIntensity: 1.5 }), [0.82, 1.232, 0], [0, 0, -0.12]));
    return g;
  },
  // p5 Ergonomic mesh chair
  p5() {
    const g = new THREE.Group(); const blk = M('#25272b', { r: 0.5 }); const mesht = M('#fff', { r: 0.9, map: meshTex([6, 6]) });
    g.add(mesh(rbox(1.0, 0.14, 0.95, 0.06), blk, [0, 0.9, 0]), mesh(rbox(0.86, 0.06, 0.82, 0.03), M('#4b5057', { r: 0.9 }), [0, 0.99, 0.0]));
    const back = new THREE.Group();
    back.add(mesh(rbox(0.96, 1.05, 0.06, 0.04), blk, [0, 0, 0]), mesh(rbox(0.8, 0.9, 0.07, 0.03), mesht, [0, 0, 0.012]));
    back.position.set(0, 1.55, -0.52); back.rotation.x = -0.1; g.add(back);
    g.add(tube(V(0, 0.9, -0.15), V(0, 1.1, -0.5), 0.04, blk));
    for (const s of [-1, 1]) { g.add(tube(V(s * 0.45, 0.95, -0.05), V(s * 0.55, 1.25, 0.0), 0.03, blk), mesh(rbox(0.1, 0.05, 0.55, 0.02), M('#16181b', { r: 0.8 }), [s * 0.55, 1.27, 0.12])); }
    g.add(mesh(cyl(0.06, 0.06, 0.55, 20), M('#8b9098', { m: 0.9, r: 0.3 }), [0, 0.57, 0]), mesh(cyl(0.12, 0.09, 0.2, 20), blk, [0, 0.38, 0]));
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const e = V(Math.cos(a) * 0.62, 0.22, Math.sin(a) * 0.62); g.add(tube(V(0, 0.3, 0), e, 0.04, blk), mesh(new THREE.SphereGeometry(0.07, 16, 12), M('#101114', { r: 0.6 }), [e.x, 0.07, e.z]), tube(e, V(e.x, 0.1, e.z), 0.03, blk)); }
    return g;
  },
  // p6 Oak standing desk
  p6() {
    const g = new THREE.Group(); const oak = M('#c79a68', { r: 0.55, map: grain('#c79a68', '#8f6a3f', [2, 1]) }); const blk = M('#202327', { r: 0.5, m: 0.3 });
    g.add(mesh(rbox(2.2, 0.08, 1.05, 0.03), oak, [0, 1.3, 0]));
    for (const s of [-1, 1]) { const x = s * 0.85; g.add(mesh(rbox(0.1, 1.2, 0.1, 0.02), blk, [x, 0.68, 0]), mesh(rbox(0.07, 0.12, 0.07, 0.01), M('#3a3f45', { r: 0.4, m: 0.4 }), [x, 0.12, 0]), mesh(rbox(0.12, 0.07, 0.95, 0.02), blk, [x, 0.035, 0]), mesh(rbox(0.1, 0.1, 0.5, 0.02), blk, [x, 1.2, 0])); }
    g.add(mesh(rbox(1.7, 0.08, 0.08, 0.02), blk, [0, 1.12, -0.3]), mesh(rbox(0.28, 0.06, 0.12, 0.02), M('#15171a', { r: 0.4 }), [0.55, 1.255, 0.5]), mesh(cyl(0.012, 0.012, 0.01, 12), M('#6ee7a0', { emissive: '#6ee7a0', emissiveIntensity: 1 }), [0.62, 1.288, 0.5]));
    return g;
  },
  // p7 Wool crew sweater
  p7() {
    const g = new THREE.Group(); const wool = M('#d8cbb0', { r: 1, map: weave('#d8cbb0', '#b8a888', [10, 10]) }); const rib = M('#c9bb9d', { r: 1, map: weave('#c9bb9d', '#9d8f72', [18, 2]) });
    g.add(garment([[0, 1.3], [-0.22, 1.34], [-0.58, 1.22], [-1.1, 0.12], [-0.95, -0.05], [-0.62, 0.7], [-0.6, 0.1]], 0.24, wool));
    g.add(mesh(rbox(1.3, 0.18, 0.3, 0.06), rib, [0, 0.14, 0]));
    const neck = mesh(new THREE.TorusGeometry(0.2, 0.065, 16, 40), rib, [0, 1.28, 0.02]); neck.scale.set(1, 0.8, 1.6); neck.rotation.x = Math.PI / 2 - 0.5; g.add(neck);
    for (const s of [-1, 1]) { const c = mesh(rbox(0.22, 0.16, 0.26, 0.06), rib, [s * 1.0, 0.04, 0], [0, 0, s * 0.45]); g.add(c); }
    return g;
  },
  // p8 Wide-leg linen trousers
  p8() {
    const g = new THREE.Group(); const lin = M('#e3d6b8', { r: 0.95, map: weave('#e3d6b8', '#b9a983', [6, 8]) });
    g.add(garment([[0, 1.5], [-0.5, 1.5], [-0.62, 0], [-0.14, 0]], 0.2, lin, 2, [0, 0.8]));
    g.add(mesh(rbox(1.02, 0.14, 0.25, 0.04), M('#d3c5a4', { r: 0.95 }), [0, 1.47, 0]));
    g.add(mesh(rbox(0.04, 0.5, 0.01, 0.005), M('#bcae8a', { r: 1 }), [0, 1.18, 0.15]));
    g.add(mesh(cyl(0.04, 0.04, 0.02, 20), M('#6d5a3a', { r: 0.4 }), [0, 1.47, 0.14], [Math.PI / 2, 0, 0]));
    g.add(mesh(rbox(0.03, 1.3, 0.01, 0.005), M('#bcae8a', { r: 1 }), [-0.38, 0.75, 0.13]), mesh(rbox(0.03, 1.3, 0.01, 0.005), M('#bcae8a', { r: 1 }), [0.38, 0.75, 0.13]));
    return g;
  },
  // p9 Noise-cancelling headphones
  p9() {
    const g = new THREE.Group(); const sil = M('#c7cbd1', { m: 0.95, r: 0.25 }); const blk = M('#1b1c1f', { r: 0.7 }); const pad = M('#26282c', { r: 0.95 });
    const band = mesh(new THREE.TorusGeometry(0.62, 0.045, 20, 64, Math.PI), sil); g.add(band);
    const padb = mesh(new THREE.TorusGeometry(0.6, 0.06, 20, 48, Math.PI * 0.55), pad, [0, 0, 0], [0, 0, Math.PI * 0.225]); g.add(padb);
    for (const s of [-1, 1]) {
      const cup = new THREE.Group();
      cup.add(mesh(cyl(0.33, 0.3, 0.2, 56), sil, [0, 0, 0], [0, 0, Math.PI / 2]));
      cup.add(mesh(cyl(0.26, 0.26, 0.03, 56), blk, [s * 0.11, 0, 0], [0, 0, Math.PI / 2]));
      const cush = mesh(new THREE.TorusGeometry(0.22, 0.09, 20, 48), pad, [-s * 0.14, 0, 0], [0, Math.PI / 2, 0]); cush.scale.set(1, 1.15, 1); cup.add(cush);
      cup.position.set(s * 0.62, -0.12, 0); g.add(cup);
      g.add(mesh(rbox(0.06, 0.24, 0.07, 0.02), sil, [s * 0.62, 0.02, 0]));
    }
    g.rotation.y = 0; return g;
  },
  // p10 Leather card holder
  p10() {
    const g = new THREE.Group(); const tan = M('#a9693a', { r: 0.7, map: grain('#a9693a', '#6d3f1d', [2, 2]) }); const dark = M('#8d5429', { r: 0.7 });
    const body = new THREE.Group();
    const colors = ['#e7e9ee', '#2f5fd0', '#e0e3e8'];
    colors.forEach((c, i) => body.add(mesh(rbox(0.8, 0.44, 0.012, 0.02), M(c, { r: 0.4 }), [(i - 1) * 0.05, 0.3 + i * 0.035, -0.02 + i * 0.012])));
    body.add(mesh(rbox(1.0, 0.7, 0.09, 0.05), tan, [0, 0.05, -0.04]), mesh(rbox(1.0, 0.46, 0.05, 0.04), dark, [0, -0.07, 0.03]));
    for (let i = 0; i < 17; i++) body.add(mesh(rbox(0.026, 0.008, 0.008, 0.003), M('#efe0c4', { r: 0.8 }), [-0.43 + i * 0.054, 0.145, 0.06]));
    body.rotation.set(-0.12, 0, 0); g.add(body); return g;
  },
  // p11 Ceramic pour-over set
  p11() {
    const g = new THREE.Group(); const cream = M('#efe6d4', { r: 0.35 }); const glass = M('#cfe3ea', { r: 0.05, transparent: true, opacity: 0.38, side: THREE.DoubleSide });
    const carafe = new THREE.LatheGeometry([[0.001, 0], [0.38, 0], [0.42, 0.05], [0.4, 0.5], [0.3, 0.8], [0.2, 1.0], [0.19, 1.2], [0.23, 1.24]].map(([x, y]) => new THREE.Vector2(x, y)), 48);
    g.add(mesh(carafe, glass, [-0.35, 0, 0]));
    g.add(mesh(new THREE.LatheGeometry([[0.001, 0.02], [0.36, 0.02], [0.4, 0.06], [0.38, 0.3], [0.001, 0.3]].map(([x, y]) => new THREE.Vector2(x, y)), 48), M('#4a2c1a', { r: 0.2 }), [-0.35, 0.03, 0]));
    const drip = new THREE.LatheGeometry([[0.001, 0], [0.04, 0], [0.06, 0.04], [0.42, 0.52], [0.44, 0.56], [0.41, 0.56], [0.05, 0.08]].map(([x, y]) => new THREE.Vector2(x, y)), 48);
    const d = mesh(drip, M('#efe6d4', { r: 0.3, side: THREE.DoubleSide }), [-0.35, 1.18, 0]); g.add(d);
    g.add(mesh(new THREE.TorusGeometry(0.46, 0.025, 12, 40), cream, [-0.35, 1.74, 0], [Math.PI / 2, 0, 0]));
    g.add(mesh(new THREE.TorusGeometry(0.17, 0.035, 12, 24, Math.PI * 1.1), cream, [0.02, 0.62, 0], [0, 0, 0.3]));
    const cup = (x, z) => { const c = new THREE.Group(); c.add(mesh(new THREE.LatheGeometry([[0.001, 0], [0.18, 0], [0.24, 0.03], [0.27, 0.3], [0.255, 0.3], [0.2, 0.05], [0.001, 0.05]].map(([a, b]) => new THREE.Vector2(a, b)), 40), M('#efe6d4', { r: 0.3, side: THREE.DoubleSide })), mesh(new THREE.TorusGeometry(0.09, 0.022, 12, 24, Math.PI * 1.2), cream, [0.3, 0.17, 0], [0, 0, -Math.PI * 0.6])); c.position.set(x, 0, z); return c; };
    g.add(cup(0.5, 0.35), cup(0.62, -0.38));
    g.children[g.children.length - 2].rotation.y = 0.3;
    return g;
  },
  // p12 Canvas weekender bag
  p12() {
    const g = new THREE.Group(); const can = M('#6f7448', { r: 0.95, map: weave('#6f7448', '#4a4e2e', [5, 3]) }); const tan = M('#a8693a', { r: 0.6 }); const brass = M('#c2a04a', { m: 0.9, r: 0.3 });
    g.add(mesh(rbox(1.9, 0.78, 0.85, 0.2, 5), can, [0, 0.5, 0]), mesh(rbox(1.8, 0.24, 0.8, 0.12), tan, [0, 0.12, 0]));
    g.add(mesh(rbox(1.1, 0.46, 0.08, 0.04), can, [0, 0.42, 0.45]), mesh(rbox(1.14, 0.05, 0.1, 0.02), tan, [0, 0.66, 0.45]), mesh(rbox(0.1, 0.1, 0.02, 0.01), brass, [0, 0.52, 0.5]));
    g.add(mesh(rbox(1.7, 0.025, 0.04, 0.01), brass, [0, 0.89, 0]), mesh(rbox(0.07, 0.09, 0.04, 0.015), brass, [0.7, 0.86, 0]));
    for (const z of [-0.18, 0.18]) g.add(mesh(new THREE.TorusGeometry(0.4, 0.035, 12, 40, Math.PI), tan, [0, 0.89, z]));
    for (const x of [-0.5, 0.5]) { g.add(mesh(rbox(0.12, 0.28, 0.04, 0.02), tan, [x, 0.9, 0.2]), mesh(rbox(0.12, 0.28, 0.04, 0.02), tan, [x, 0.9, -0.2])); }
    const curve = new THREE.CatmullRomCurve3([V(-0.95, 0.75, 0.25), V(-0.75, 1.2, 0.4), V(0, 1.4, 0.45), V(0.75, 1.2, 0.4), V(0.95, 0.75, 0.25)]);
    g.add(mesh(new THREE.TubeGeometry(curve, 48, 0.028, 8), tan));
    for (const x of [-0.95, 0.95]) g.add(mesh(new THREE.SphereGeometry(0.05, 16, 12), brass, [x, 0.75, 0.25]));
    return g;
  },
};

const FALLBACK = (id) => { const g = new THREE.Group(); g.add(mesh(rbox(1, 1, 1, 0.12, 4), M('#7b8cff', { r: 0.4 }), [0, 0.5, 0])); return g; };

/** Builds a normalised model: bounding-sphere radius 1, centred on x/z, sitting on y = 0. */
export function buildModel(id) {
  const g = (builders[id] || (() => FALLBACK(id)))();
  const root = new THREE.Group(); root.add(g);
  const box = new THREE.Box3().setFromObject(g); const size = box.getSize(new THREE.Vector3()); const c = box.getCenter(new THREE.Vector3());
  const s = 2 / size.length() * 1.12 * 1; g.scale.setScalar(s * 1.0);
  const b2 = new THREE.Box3().setFromObject(g); const c2 = b2.getCenter(new THREE.Vector3());
  g.position.set(-c2.x, -b2.min.y, -c2.z);
  const h = b2.max.y - b2.min.y; root.userData.height = h;
  root.traverse((o) => { if (o.isMesh) { o.castShadow = false; } });
  return root;
}

export function disposeModel(root) {
  root.traverse((o) => { if (o.isMesh) { o.geometry?.dispose(); const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach((m) => { m.map?.dispose(); m.dispose(); }); } });
}

/** Soft blob shadow lying on the floor under the product. */
export function makeShadow(scale = 2.3) {
  const tex = canvasTex((g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(20,22,26,.5)'); gr.addColorStop(0.45, 'rgba(20,22,26,.2)'); gr.addColorStop(1, 'rgba(20,22,26,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, 128, 128, [1, 1]);
  const m = mesh(new THREE.PlaneGeometry(scale, scale), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }), [0, 0.002, 0], [-Math.PI / 2, 0, 0]);
  return m;
}

export function makeEnvironment(renderer) {
  const pm = new THREE.PMREMGenerator(renderer);
  const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose(); return tex;
}

export { VIEWS } from './views.js';
