// Renders each product once to a static PNG using ONE shared offscreen renderer, one at a time.
import * as THREE from 'three';
import { buildModel, disposeModel, makeShadow, makeEnvironment, VIEWS } from './models.js';

let renderer = null, env = null, failed = false;
const cache = new Map();
let queue = Promise.resolve();

function init() {
  if (failed) return false;
  if (renderer && !renderer.getContext().isContextLost()) return true;
  try {
    const canvas = document.createElement('canvas');
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    env = makeEnvironment(renderer);
    return true;
  } catch (e) { failed = true; renderer = null; return false; }
}

function render(id, view, size) {
  if (!init()) return null;
  const scene = new THREE.Scene(); scene.environment = env;
  const key = new THREE.DirectionalLight('#ffffff', 1.6); key.position.set(3, 5, 4); scene.add(key);
  const model = buildModel(id); scene.add(model, makeShadow());
  const v = VIEWS[view] || VIEWS[0]; const h = model.userData.height;
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  cam.position.setFromSpherical(new THREE.Spherical(4.8, v.pol, v.az)).add(new THREE.Vector3(0, h / 2, 0)); cam.lookAt(0, h / 2, 0);
  renderer.setSize(size, size, false); renderer.setClearColor(0x000000, 0); renderer.render(scene, cam);
  const url = renderer.domElement.toDataURL('image/png');
  scene.traverse((o) => { if (o.isMesh && o.material?.map && o.geometry?.type === 'PlaneGeometry') o.material.map.dispose(); });
  disposeModel(model);
  return url;
}

export function snapshot(id, view = 0, size = 400) {
  const k = `${id}:${view}:${size}`;
  if (cache.has(k)) return cache.get(k);
  const p = (queue = queue.then(() => new Promise((res) => setTimeout(res, 12))).then(() => { try { return render(id, view, size); } catch (e) { return null; } }));
  cache.set(k, p);
  p.then((u) => { if (!u) cache.delete(k); });
  return p;
}
