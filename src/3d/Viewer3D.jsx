// Interactive product viewer (lazy-loaded). Drag/touch to rotate, wheel/pinch to zoom, slow auto-rotate.
import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { buildModel, disposeModel, makeShadow, makeEnvironment, VIEWS } from './models.js';

function Scene({ id, view, zoomed, onReady }) {
  const { gl, scene, camera } = useThree();
  const controls = useRef();
  const model = useMemo(() => buildModel(id), [id]);
  const shadow = useMemo(() => makeShadow(), []);
  const h = model.userData.height; const target = useMemo(() => new THREE.Vector3(0, h / 2, 0), [h]);
  useEffect(() => { const t = makeEnvironment(gl); scene.environment = t; return () => { scene.environment = null; t.dispose(); }; }, [gl, scene]);
  useEffect(() => () => disposeModel(model), [model]);
  useEffect(() => { onReady?.(); }, [onReady]);
  useEffect(() => {
    const v = VIEWS[view] || VIEWS[0]; const c = controls.current; if (!c) return;
    const d = zoomed ? 3.1 : 4.8;
    camera.position.setFromSpherical(new THREE.Spherical(d, v.pol, v.az)).add(target); camera.lookAt(target); c.target.copy(target); c.update();
  }, [view, zoomed, camera, target]);
  useEffect(() => {
    const c = controls.current; if (!c) return;
    if (window.matchMedia?.('(pointer: coarse)').matches) c.domElement.style.touchAction = 'pan-y';
    let t; const stop = () => { c.autoRotate = false; clearTimeout(t); }; const go = () => { clearTimeout(t); t = setTimeout(() => { c.autoRotate = true; }, 3500); };
    c.addEventListener('start', stop); c.addEventListener('end', go);
    return () => { c.removeEventListener('start', stop); c.removeEventListener('end', go); clearTimeout(t); };
  }, []);
  return (
    <>
      <directionalLight position={[3, 5, 4]} intensity={1.5} />
      <primitive object={model} /><primitive object={shadow} />
      <OrbitControls ref={controls} target={target} enablePan={false} enableDamping dampingFactor={0.08} autoRotate autoRotateSpeed={1.1} minDistance={2.2} maxDistance={7} minPolarAngle={0.2} maxPolarAngle={Math.PI / 2 - 0.02} />
    </>
  );
}

export default function Viewer3D({ id, view = 0, zoomed = false, onReady }) {
  return (
    <Canvas dpr={[1, 1.6]} camera={{ fov: 30, position: [3, 2, 4], near: 0.1, far: 50 }} gl={{ antialias: true, alpha: true, powerPreference: 'low-power', toneMapping: THREE.ACESFilmicToneMapping }}
      style={{ position: 'absolute', inset: 0, cursor: 'grab' }} aria-label="Interactive 3D product viewer">
      <Scene id={id} view={view} zoomed={zoomed} onReady={onReady} />
    </Canvas>
  );
}
