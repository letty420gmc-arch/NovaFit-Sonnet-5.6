'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLang } from './Lang';
import { MOCKUPS } from '../public/mockups/shared/list';
import ARCHIVE from '../lib/mockup-archive.json';

const site = (id) => `https://novafit-${id}-letty420gmc-9036s-projects.vercel.app`;
// round: [title es, title en, what changed es, what changed en, saved deployment]
const ROUNDS = {
  r14: ['Sitio completo', 'Full website', 'Páginas de disciplinas y sucursales, reserva, Nova AI.', 'Discipline and branch pages, booking, Nova AI.'],
  r12: ['Ronda 12 y 13', 'Rounds 12 and 13', 'Recepcionista virtual, ES/EN, Google Maps.', 'Virtual receptionist, ES/EN, Google Maps.', '2pthganfc'],
  r11: ['Ronda 11', 'Round 11', 'Ajustes del mapa y el encabezado.', 'Map and header fixes.', 'ra82sej07'],
  r10: ['Ronda 10', 'Round 10', 'Portada en tres líneas con tres videos.', 'Three-line headline with three video blades.'],
  r09: ['Ronda 9', 'Round 9', 'Videos recortados y con nuevo color.', 'Footage regraded and re-cut.'],
  r08: ['Ronda 8', 'Round 8', 'Precios y sucursales más claros.', 'Clearer pricing and branches.'],
  r07: ['Ronda 7', 'Round 7', 'Nueva portada.', 'Rebuilt hero.'],
  r06: ['Ronda 6', 'Round 6', 'Mapa suavizado.', 'Softer map.', 'dj7dpflog'],
  r05: ['Ronda 5', 'Round 5', 'Menú sólido y mosaicos de color.', 'Solid header and colour tiles.'],
  r04: ['Ronda 4', 'Round 4', 'Pestañas en el celular.', 'Mobile tabs.'],
  r03: ['Ronda 3', 'Round 3', 'Texto de portada sobre negro.', 'Hero copy on black.'],
  r02: ['Ronda 2', 'Round 2', 'Correcciones de la primera versión.', 'First round of fixes.'],
  r01: ['Ronda 1', 'Round 1', 'La primera versión.', 'The very first build.'],
  'r02-compare': ['Comparación', 'Comparison sheet', 'Referencias de la marca junto al sitio.', 'Brand references next to the site.'],
};
const ORDER = Object.keys(ROUNDS);

export default function Gallery() {
  const { t } = useLang();
  const [open, setOpen] = useState(null); // {round, i}
  const dlg = useRef(null);
  const files = open ? ARCHIVE.find((r) => r.round === open.round).files : [];
  useEffect(() => { if (open) !dlg.current.open && dlg.current.showModal(); else dlg.current.close(); }, [open]);
  const step = (d) => setOpen((o) => ({ ...o, i: (o.i + d + files.length) % files.length }));
  const url = (round, f) => `/mockups/archive/${round}/${f}`;

  return (
    <div className="gallery">
      <section className="g-head">
        <h1>Mockups</h1>
        <p>{t('Veinte conceptos nuevos que podés usar, y todas las versiones anteriores del sitio.', 'Twenty new concepts you can click through, and every earlier version of the website.')}</p>
        <div><a className="btn btn-sm" href="#nuevos">{t('Los 20 nuevos', 'The 20 new ones')}</a><a className="btn btn-sm" href="#archivo">{t('Versiones anteriores', 'Earlier versions')}</a></div>
      </section>

      <section id="nuevos" className="g-grid">
        {MOCKUPS.map(([slug, name, es, en]) => (
          <a key={slug} className="g-card" href={`/mockups/${slug}.html`}>
            <img src={`/mockups/thumbs/${slug}.webp`} alt="" loading="lazy" width="720" height="450" />
            <strong>{name}</strong>
            <span>{t(es, en)}</span>
          </a>
        ))}
      </section>

      <section id="archivo" className="g-arch">
        <h2>{t('Versiones anteriores', 'Earlier versions')}</h2>
        <p>{t('Capturas de cada ronda. Tocá una para verla completa.', 'Screenshots from every round. Tap one to see it in full.')}</p>
        {[...ARCHIVE].sort((a, b) => ORDER.indexOf(a.round) - ORDER.indexOf(b.round)).map(({ round, files: list }, n) => {
          const [es, en, dEs, dEn, dep] = ROUNDS[round];
          return (
            <details key={round} open={n === 0}>
              <summary><b>{t(es, en)}</b><span>{t(dEs, dEn)}</span><i>{list.length}</i></summary>
              {round === 'r14' && <p><Link href="/">{t('Abrir el sitio actual', 'Open the current site')}</Link></p>}
              {dep && <p><a href={site(dep)} target="_blank" rel="noreferrer">{t('Abrir esta versión funcionando (pide tu cuenta de Vercel)', 'Open this version running (asks for your Vercel sign-in)')}</a></p>}
              <div className="g-shots">
                {list.map(([file, name], i) => (
                  <button type="button" key={file} onClick={() => setOpen({ round, i })}>
                    <img src={`/mockups/archive/${round}/thumbs/${name}.webp`} alt={`${en} ${name}`} loading="lazy" />
                    <span>{name}</span>
                  </button>
                ))}
              </div>
            </details>
          );
        })}
      </section>

      <dialog ref={dlg} className="g-view" onClose={() => setOpen(null)} data-lenis-prevent onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
        {open && (
          <>
            <div className="g-bar">
              <button type="button" onClick={() => step(-1)} aria-label={t('Anterior', 'Previous')}>‹</button>
              <a href={url(open.round, files[open.i][0])} download>{t('Descargar', 'Download')} {files[open.i][1]}</a>
              <button type="button" onClick={() => step(1)} aria-label={t('Siguiente', 'Next')}>›</button>
              <button type="button" onClick={() => setOpen(null)} aria-label={t('Cerrar', 'Close')}>×</button>
            </div>
            <img src={url(open.round, files[open.i][0])} alt={files[open.i][1]} />
          </>
        )}
      </dialog>
    </div>
  );
}
