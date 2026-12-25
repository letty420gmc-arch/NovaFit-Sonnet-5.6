'use client';
import { useEffect, useState } from 'react';
import { BRANCHES, boliviaNow, status, mapsUrl, waUrl } from '../lib/data';

// Schematic of the city: distances from Plaza 24 de Septiembre, ring roads drawn as circles.
const C = { lat: -17.7833, lon: -63.1821 };
const xy = (b) => [(b.lon - C.lon) * 106 * 70, (C.lat - b.lat) * 111 * 70];
const RINGS = [1, 1.9, 2.9, 3.9, 4.9, 5.9, 7, 8.3];
// Nudges keep neighbouring labels apart.
const NUDGE = { dumont: -16, moscu: 14, 'express-dumont': 14 };
const LABELS = { doblevia: [-1, 'Doble Vía'], dumont: [-1, 'Santos Dumont'], sur: [-1, 'Sur'], plan3000: [1, 'Plan 3000'], moscu: [-1, 'Moscú'], 'express-dumont': [1, 'Express Dumont'], 'express-sanpedro': [1, 'Alto San Pedro'] };

export default function Branches() {
  const [id, setId] = useState('doblevia');
  const [now, setNow] = useState(null);
  useEffect(() => setNow(boliviaNow()), []);
  const b = BRANCHES.find((x) => x.id === id);
  const s = now && status(b, now);

  return (
    <section className="branches" id="sucursales">
      <div className="head head-line" data-reveal>
        <h2>Entrená <em>cerca de casa</em></h2>
        <p>Siete sucursales, del 3er al 8vo anillo. Tocá una en el mapa o en la lista.</p>
      </div>
      <div className="branch-grid">
        <div className="map" data-reveal>
          <svg viewBox="-400 -70 970 650" role="group" aria-label="Mapa esquemático de sucursales">
            <defs>
              <radialGradient id="fade" gradientUnits="userSpaceOnUse" cx="30" cy="260" r="340"><stop offset=".62" stopColor="#fff" /><stop offset="1" stopColor="#000" /></radialGradient>
              <mask id="soft" maskUnits="userSpaceOnUse" x="-430" y="-110" width="1040" height="780"><rect x="-430" y="-110" width="1040" height="780" fill="url(#fade)" /></mask>
            </defs>
            <g mask="url(#soft)">
              {RINGS.map((r, i) => <circle key={r} r={r * 70} className={i === 7 || i === 2 ? 'ring strong' : 'ring'} />)}
            </g>
            {[3, 5, 6, 8].map((n) => <text key={n} className="ring-label" x={RINGS[n - 1] * 70 * 0.82} y={RINGS[n - 1] * 70 * 0.57}>{n}º anillo</text>)}
            <circle r="7" className="plaza" /><text className="ring-label plaza-label" y="-16" textAnchor="middle">Plaza 24 de Septiembre</text>
            {BRANCHES.map((p) => {
              const [x, y] = xy(p);
              const [side, label] = LABELS[p.id];
              return (
                <g key={p.id} transform={`translate(${x} ${y})`} className={`pin ${p.id === id ? 'on' : ''}`} role="button" tabIndex={0}
                  aria-label={p.name} aria-pressed={p.id === id} onClick={() => setId(p.id)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setId(p.id); } }}>
                  <circle r="24" className="hit" />
                  <path d="M-9 9 L-3 -11 L13 -11 L7 9 Z" />
                  <text x={side * 20} y={6 + (NUDGE[p.id] || 0)} textAnchor={side > 0 ? 'start' : 'end'}>{label}</text>
                </g>
              );
            })}
          </svg>
          <small>Esquema aproximado, no a escala exacta.</small>
        </div>

        <article className="card" aria-live="polite">
          <div className="card-photo">
            {b.photo ? <img key={b.photo} src={b.photo} alt={`Sede ${b.name}`} /> : <img src="/brand/nf.svg" alt="" className="card-mark" />}
          </div>
          <div className="card-body">
            <h3>{b.name}</h3>
            {s && <p className={`state ${s.open ? 'open' : ''}`}>{s.label}{s.special ? ' (horario de feriado)' : ''}</p>}
            <p>{b.address}</p>
            <dl>
              <div><dt>Lunes a viernes</dt><dd>{b.hours[1].join(' a ')}</dd></div>
              <div><dt>Sábado</dt><dd>{b.hours[6].join(' a ')}</dd></div>
              <div><dt>Domingo</dt><dd>{b.hours[0] ? b.hours[0].join(' a ') : 'Cerrado'}</dd></div>
            </dl>
            <div className="actions">
              <a className="btn" href={waUrl(b.phone, `Hola NovaFit ${b.name}, quiero información de los planes.`)} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="btn btn-ghost" href={mapsUrl(b)} target="_blank" rel="noreferrer">Cómo llegar</a>
              {b.social && <a className="link" href={b.social} target="_blank" rel="noreferrer">Ver su perfil</a>}
            </div>
          </div>
        </article>
      </div>
      <ul className="branch-list">
        {BRANCHES.map((p) => (
          <li key={p.id}><button type="button" className={p.id === id ? 'on' : ''} aria-pressed={p.id === id} onClick={() => setId(p.id)}><strong>{p.name}</strong><span>{p.zone}</span></button></li>
        ))}
      </ul>
    </section>
  );
}
