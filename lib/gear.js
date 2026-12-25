// Gym equipment built from code with three.js primitives.
export function makeGear(THREE) {
  const steel = new THREE.MeshStandardMaterial({ color: 0xc9ccd2, metalness: 1, roughness: 0.28 });
  const iron = new THREE.MeshStandardMaterial({ color: 0x17171a, metalness: 0.75, roughness: 0.42 });
  const yellow = new THREE.MeshStandardMaterial({ color: 0xfcbc09, metalness: 0.35, roughness: 0.34 });
  const leather = new THREE.MeshStandardMaterial({ color: 0x151518, metalness: 0.1, roughness: 0.5 });
  const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); return m; };
  const group = (...kids) => { const g = new THREE.Group(); g.add(...kids); return g; };
  const rod = (r, len, mat, x = 0, y = 0) => { const m = mesh(new THREE.CylinderGeometry(r, r, len, 40), mat, x, y); m.rotation.z = Math.PI / 2; return m; };

  // A plate is a lathed profile: raised rim, dished face, centre hole.
  function plate(radius, width, mat = yellow) {
    const w = width / 2;
    const pts = [[0.13, -w], [0.3, -w], [0.36, -w * 0.45], [radius - 0.16, -w * 0.45], [radius - 0.11, -w], [radius - 0.02, -w], [radius, -w + 0.02], [radius, w - 0.02], [radius - 0.02, w], [radius - 0.11, w], [radius - 0.16, w * 0.45], [0.36, w * 0.45], [0.3, w], [0.13, w]].map(([x, y]) => new THREE.Vector2(x, y));
    const m = mesh(new THREE.LatheGeometry(pts, 96), mat);
    m.rotation.z = Math.PI / 2;
    return group(m);
  }
  const bar = () => group(rod(0.075, 6.4, steel), rod(0.13, 1.35, steel, 2.55), rod(0.13, 1.35, steel, -2.55), rod(0.19, 0.1, iron, 1.83), rod(0.19, 0.1, iron, -1.83));

  const builders = {
    barbell() {
      const g = bar();
      for (const s of [-1, 1]) [[1.15, 0.22, yellow, 2.02], [0.95, 0.2, iron, 2.25], [0.7, 0.16, yellow, 2.45]].forEach(([r, w, m, x]) => { const p = plate(r, w, m); p.position.x = s * x; g.add(p); });
      g.scale.setScalar(0.78);
      return g;
    },
    dumbbell() {
      const g = group(rod(0.14, 2.6, steel));
      for (const s of [-1, 1]) [[0.85, 0.26, iron, 0.9], [0.7, 0.24, yellow, 1.18]].forEach(([r, w, m, x]) => { const p = plate(r, w, m); p.position.x = s * x; g.add(p); });
      g.scale.setScalar(1.35);
      return g;
    },
    plate() { const p = plate(1.9, 0.42); const ring = mesh(new THREE.TorusGeometry(1.25, 0.04, 16, 96), iron, 0.12); ring.rotation.y = Math.PI / 2; p.add(ring); p.rotation.y = -1.2; return group(p); },
    kettlebell() {
      const body = mesh(new THREE.SphereGeometry(1.3, 64, 48), iron, 0, -0.35);
      body.scale.y = 0.94;
      const handle = mesh(new THREE.TorusGeometry(0.85, 0.2, 24, 80, Math.PI * 1.25), steel, 0, 0.95);
      handle.rotation.z = -Math.PI * 0.125;
      const band = mesh(new THREE.TorusGeometry(1.3, 0.09, 16, 96), yellow, 0, -0.35);
      band.rotation.x = Math.PI / 2;
      return group(body, handle, band, mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.18, 48), iron, 0, -1.52));
    },
    bag() {
      const g = group(mesh(new THREE.CapsuleGeometry(0.85, 2.0, 16, 48), leather, 0, -0.45));
      for (const y of [0.45, -1.35]) { const band = mesh(new THREE.CylinderGeometry(0.87, 0.87, 0.2, 64, 1, true), yellow, 0, y); g.add(band); }
      const top = new THREE.Vector3(0, 2.5, 0);
      for (let i = 0; i < 4; i += 1) {
        const a = (i / 4) * Math.PI * 2 + 0.4;
        const from = new THREE.Vector3(Math.cos(a) * 0.62, 1.1, Math.sin(a) * 0.62);
        const dir = top.clone().sub(from);
        const chain = mesh(new THREE.CylinderGeometry(0.035, 0.035, dir.length(), 8), steel);
        chain.position.copy(from).addScaledVector(dir, 0.5);
        chain.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
        g.add(chain);
      }
      g.add(mesh(new THREE.TorusGeometry(0.14, 0.04, 12, 32), steel, 0, 2.55));
      return g;
    },
    rings() {
      const g = group(rod(0.11, 4.2, steel, 0, 1.9));
      for (const s of [-1, 1]) {
        g.add(mesh(new THREE.BoxGeometry(0.16, 2.3, 0.05), leather, s * 0.95, 0.75));
        g.add(mesh(new THREE.TorusGeometry(0.62, 0.12, 24, 80), yellow, s * 0.95, -0.95));
      }
      return g;
    },
  };
  return { build: (kind) => (builders[kind] || builders.plate)(), plate, bar, yellow, iron, materials: [steel, iron, yellow, leather] };
}
