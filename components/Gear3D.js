'use client';
import { useRef } from 'react';
import useScene from './useScene';
import { makeGear } from '../lib/gear';

// One piece of equipment that turns with time, scroll and pointer.
export default function Gear3D({ kind, className = '' }) {
  const ref = useRef(null);
  useScene(ref, ({ THREE, scene, camera }) => {
    const item = makeGear(THREE).build(kind);
    const box = new THREE.Box3().setFromObject(item);
    const size = box.getSize(new THREE.Vector3());
    item.position.sub(box.getCenter(new THREE.Vector3()));
    const spin = new THREE.Group(); spin.add(item); scene.add(spin);
    const radius = size.length() / 2;
    let px = 0; let py = 0;
    const move = (e) => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; };
    addEventListener('pointermove', move, { passive: true });
    return (t, w, h) => {
      camera.position.set(0, 0, (radius / Math.sin((camera.fov * Math.PI) / 360)) * Math.max(1, h / w) * 0.98);
      camera.lookAt(0, 0, 0);
      const turn = kind === 'barbell' || kind === 'rings' ? Math.sin(t * 0.5) * 0.45 - 0.35 : t * 0.45;
      spin.rotation.y = turn + window.scrollY * 0.003 + px * 0.8;
      spin.rotation.x = 0.16 + py * 0.35;
      spin.rotation.z = kind === 'bag' ? Math.sin(t * 1.6) * 0.07 - px * 0.25 : kind === 'barbell' || kind === 'dumbbell' ? -0.22 : 0;
    };
  }, [kind]);
  return <div ref={ref} className={`gear ${className}`} aria-hidden="true" />;
}
