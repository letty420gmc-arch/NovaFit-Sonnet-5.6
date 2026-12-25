'use client';
import { useEffect } from 'react';

// Shared three.js setup: studio reflections, draws only while on screen, cleans up after itself.
// `setup` gets { THREE, scene, camera } and returns a per-frame function (time, width, height).
export default function useScene(ref, setup, deps = []) {
  useEffect(() => {
    const host = ref.current;
    let dead = false;
    let clean = () => {};
    Promise.all([import('three'), import('three/examples/jsm/environments/RoomEnvironment.js')]).then(([THREE, { RoomEnvironment }]) => {
      if (dead) return;
      let renderer;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { host.dataset.nogl = '1'; return; }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      host.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.55;
      const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 5);
      const rim = new THREE.DirectionalLight(0xfcbc09, 2.4); rim.position.set(-5, 1, -3);
      scene.add(key, rim);
      const frame = setup({ THREE, scene, camera });
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let w = 0; let h = 0; let id = 0; let visible = false;
      const draw = (ms) => { if (!w || !h) return; frame(still ? 0 : ms / 1000, w, h); renderer.render(scene, camera); };
      const loop = (ms) => { draw(ms); id = visible && !still ? requestAnimationFrame(loop) : 0; };
      const size = new ResizeObserver(() => {
        w = host.clientWidth; h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h; camera.updateProjectionMatrix();
        draw(performance.now());
      });
      size.observe(host);
      const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !id) id = requestAnimationFrame(loop); });
      seen.observe(host);
      if (still) addEventListener('scroll', draw, { passive: true });
      clean = () => {
        cancelAnimationFrame(id); size.disconnect(); seen.disconnect(); removeEventListener('scroll', draw);
        scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
        scene.environment.dispose(); pmrem.dispose(); renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
      };
    });
    return () => { dead = true; clean(); };
  }, deps);
}
