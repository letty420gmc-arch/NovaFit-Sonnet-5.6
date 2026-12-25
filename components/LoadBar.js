'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import useScene from './useScene';
import { makeGear } from '../lib/gear';
import { useLang } from './Lang';

const PAIRS = [[1.45, 0.24, 25], [1.3, 0.22, 20], [1.08, 0.2, 15], [0.86, 0.18, 10]];
const STEPS = [
  ['/disciplinas', 'Elegí tu disciplina', 'Pick your discipline', 'Hierro, guantes o baile. Hay doce maneras de empezar.', 'Iron, gloves or dance. There are twelve ways to start.'],
  ['/sucursales', 'Elegí tu sucursal', 'Pick your branch', 'Siete sedes en la zona sur. La más cercana te queda a mano.', 'Seven branches on the south side. One is close to you.'],
  ['/planes', 'Elegí tu plan', 'Pick your plan', 'Desde un día suelto hasta el año completo.', 'From a single day to a full year.'],
  ['/reservar', 'Vení a entrenar', 'Come and train', 'Armá tu reserva y la confirmás por WhatsApp.', 'Set up your booking and confirm it on WhatsApp.'],
];

// The bar loads one pair of plates for each step as the visitor scrolls.
export default function LoadBar() {
  const { t } = useLang();
  const section = useRef(null);
  const stage = useRef(null);
  const [step, setStep] = useState(0);
  const shown = useRef(0);

  useScene(stage, ({ THREE, scene, camera }) => {
    const kit = makeGear(THREE);
    const rig = kit.bar();
    let x = 1.99;
    const pairs = PAIRS.map(([r, w], i) => {
      const at = x + w / 2; x += w + 0.02;
      return [-1, 1].map((s) => { const p = kit.plate(r, w, i % 2 ? kit.iron : kit.yellow); p.userData = { s, at }; rig.add(p); return p; });
    });
    scene.add(rig);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let p = 0;
    return (time, w, h) => {
      const box = section.current.getBoundingClientRect();
      const goal = still ? 1 : Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - innerHeight)));
      p = still ? goal : p + (goal - p) * 0.12;
      pairs.forEach((pair, i) => {
        const k = Math.min(1, Math.max(0, p * 4.6 - i));
        const ease = 1 - (1 - k) ** 3;
        pair.forEach((m) => { m.visible = k > 0; m.position.x = m.userData.s * (m.userData.at + (1 - ease) * 4); m.rotation.x = (1 - ease) * 3 * m.userData.s; });
      });
      const next = Math.min(3, Math.floor(p * 4));
      if (next !== shown.current) { shown.current = next; setStep(next); }
      // Keep the whole loaded bar in frame on narrow screens.
      const dist = 3.9 / (Math.tan((camera.fov * Math.PI) / 360) * Math.min(camera.aspect, 2.1));
      camera.position.set(0, 0.6, Math.max(7.5, dist));
      camera.lookAt(0, 0, 0);
      rig.rotation.y = 0.55 - p * 0.95;
      rig.rotation.x = Math.sin(time * 0.6) * 0.04;
    };
  });

  const kg = 20 + PAIRS.slice(0, step + 1).reduce((n, [, , w]) => n + w * 2, 0);
  return (
    <section className="load" ref={section} aria-label={t('Cómo empezar', 'How to start')}>
      <div className="load-stick">
        <h2>{t('Cargá', 'Load')} <em>{t('tu barra', 'your bar')}</em></h2>
        <p className="load-kg"><b key={kg}>{kg}</b> kg</p>
        <div className="load-stage" ref={stage} aria-hidden="true" />
        <ul className="load-steps">
          {STEPS.map(([href, es, en, tes, ten], i) => (
            <li key={href} className={i === step ? 'on' : i < step ? 'done' : ''}>
              <Link href={href}><strong>{t(es, en)}</strong><span>{t(tes, ten)}</span></Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
