'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BRANCHES, boliviaNow, status, mapsUrl, waUrl, embedUrl } from '../lib/data';
import { useLang } from './Lang';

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
  const [view, setView] = useState('google');
  const { lang, t } = useLang();
  useEffect(() => setNow(boliviaNow()), []);
  const b = BRANCHES.find((x) => x.id === id);
  const s = now && status(b, now, lang);

  return (
    <section className="branches" id="sucursales">
      <div className="head head-line" data-reveal>
        <h2>{t('Entrená', 'Train')} <em>{t('cerca de casa', 'near home')}</em></h2>
        <p>{t('Siete sucursales, del 3er al 8vo anillo. Elegí una en la lista y mirala en Google Maps.', 'Seven branches, from the 3rd to the 8th ring road. Pick one from the list and see it on Google Maps.')}</p>
      </div>
      <div className="branch-grid">
        <div className="map" data-reveal>
          <div className="map-tabs" role="group" aria-label={t('Tipo de mapa', 'Map type')}>
            {[['google', 'Google Maps'], ['all', t('Las 7 sedes', 'All 7 branches')]].map(([k, l]) => <button key={k} type="button" className={view === k ? 'on' : ''} aria-pressed={view === k} onClick={() => setView(k)}>{l}</button>)}
          </div>
          {view === 'google' ? (
            <iframe key={b.id + lang} className="gmap" src={embedUrl(b, lang)} title={t(`Google Maps: NovaFit ${b.name}`, `Google Maps: NovaFit ${b.name}`)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          ) : (<>
          <svg viewBox="-400 -70 970 650" role="group" aria-label={t('Mapa esquemático de sucursales', 'Schematic map of the branches')}>
            <defs>
              <radialGradient id="fade" gradientUnits="userSpaceOnUse" cx="30" cy="260" r="340"><stop offset=".62" stopColor="#fff" /><stop offset="1" stopColor="#000" /></radialGradient>
              <mask id="soft" maskUnits="userSpaceOnUse" x="-430" y="-110" width="1040" height="780"><rect x="-430" y="-110" width="1040" height="780" fill="url(#fade)" /></mask>
            </defs>
            <g mask="url(#soft)">
              {RINGS.map((r, i) => <circle key={r} r={r * 70} className={i === 7 || i === 2 ? 'ring strong' : 'ring'} />)}
            </g>
            {[3, 5, 6, 8].map((n) => <text key={n} className="ring-label" x={RINGS[n - 1] * 70 * 0.82} y={RINGS[n - 1] * 70 * 0.57}>{t(`${n}º anillo`, `Ring ${n}`)}</text>)}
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
          <small>{t('Esquema aproximado, no a escala exacta.', 'Approximate sketch, not to exact scale.')}</small>
          </>)}
          {view === 'google' && (b.id === 'plan3000' || b.id.startsWith('express')) && <small>{t('Ubicación aproximada: confirmala por WhatsApp.', 'Approximate location: confirm it on WhatsApp.')}</small>}
        </div>

        <article className="card" aria-live="polite">
          <div className="card-photo">
            {b.photo ? <img key={b.photo} src={b.photo} alt={t(`Sede ${b.name}`, `${b.name} branch`)} /> : <img src="/brand/nf.svg" alt="" className="card-mark" />}
          </div>
          <div className="card-body">
            <h3>{b.name}</h3>
            {s && <p className={`state ${s.open ? 'open' : ''}`}>{s.label}{s.special ? t(' (horario de feriado)', ' (holiday hours)') : ''}</p>}
            <p>{lang === 'en' ? b.addressEn : b.address}</p>
            <dl>
              <div><dt>{t('Lunes a viernes', 'Monday to Friday')}</dt><dd>{b.hours[1].join(t(' a ', ' to '))}</dd></div>
              <div><dt>{t('Sábado', 'Saturday')}</dt><dd>{b.hours[6].join(t(' a ', ' to '))}</dd></div>
              <div><dt>{t('Domingo', 'Sunday')}</dt><dd>{b.hours[0] ? b.hours[0].join(t(' a ', ' to ')) : t('Cerrado', 'Closed')}</dd></div>
            </dl>
            <div className="actions">
              <a className="btn" href={waUrl(b.phone, t(`Hola NovaFit ${b.name}, quiero información de los planes.`, `Hi NovaFit ${b.name}, I would like information about your plans.`))} target="_blank" rel="noreferrer">WhatsApp</a>
              <Link className="btn btn-ghost" href={`/sucursales/${b.id}`}>{t('Ver sede', 'Branch page')}</Link>
              <a className="btn btn-ghost" href={mapsUrl(b)} target="_blank" rel="noreferrer">{t('Cómo llegar', 'Directions')}</a>
              {b.social && <a className="link" href={b.social} target="_blank" rel="noreferrer">{t('Ver su perfil', 'See their page')}</a>}
            </div>
          </div>
        </article>
      </div>
      <ul className="branch-list">
        {BRANCHES.map((p) => (
          <li key={p.id}><button type="button" className={p.id === id ? 'on' : ''} aria-pressed={p.id === id} onClick={() => setId(p.id)}><strong>{p.name}</strong><span>{lang === 'en' ? p.zoneEn : p.zone}</span></button></li>
        ))}
      </ul>
    </section>
  );
}
