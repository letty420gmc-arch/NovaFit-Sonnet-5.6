'use client';
import { useEffect, useState } from 'react';
import { PLANS, PROMO } from '../lib/data';
import { useLang } from './Lang';
import CountUp from './CountUp';

const TABS = [['solo', 'Para mí', 'Just me'], ['amigos', 'Con amigos', 'With friends'], ['mega', 'Todas las sedes', 'All branches']];
const pick = (name) => { dispatchEvent(new CustomEvent('nf-plan', { detail: name })); };

export default function Plans() {
  const [tab, setTab] = useState('solo');
  const { lang, t } = useLang();
  const [promo, setPromo] = useState(false);
  useEffect(() => setPromo(Date.now() < Date.parse(PROMO.ends)), []);

  return (
    <section className="plans" id="planes">
      <div className="head head-line" data-reveal>
        <h2>{t('Precios', 'Prices')} <em>{t('a la vista', 'up front')}</em></h2>
        <p>{t('En bolivianos. Todos los planes incluyen aparatos, cardio y una disciplina a elección.', 'In bolivianos. Every plan includes machines, cardio and one discipline of your choice.')}</p>
      </div>

      {promo && (
        <a className="promo" href="#inscribite" onClick={() => pick('Promo Navideña')} data-reveal>
          <strong>{t('Promo Navideña, hasta el 26 de diciembre', 'Christmas promo, until 26 December')}</strong>
          <span>{t('Semestral', '6 months')} <b>Bs {PROMO.semestral}</b></span>
          <span>{t('Anual', 'Annual')} <b>Bs {PROMO.anual}</b><small>{t('Santos Dumont y Sur', 'Santos Dumont and Sur')}</small></span>
          <span className="promo-go">{t('La quiero', 'I want it')}</span>
        </a>
      )}

      <div className="tabs" role="group" aria-label={t('Tipo de plan', 'Plan type')}>
        {TABS.map(([k, es, en]) => <button key={k} type="button" className={tab === k ? 'on' : ''} aria-pressed={tab === k} onClick={() => setTab(k)}>{t(es, en)}</button>)}
      </div>

      <ul key={tab} className={`cards cards-${tab}`}>
        {PLANS[tab].map((p, i) => (
          <li key={p.name} className={p.star ? 'star' : ''} style={{ '--i': i }}>
            <h3>{lang === 'en' ? p.en : p.name}</h3>
            <p className="price"><small>Bs</small><CountUp to={p.price} /></p>
            <p>{lang === 'en' ? p.noteEn : p.note}</p>
            <a href="#inscribite" onClick={() => pick(p.name)}>{t('Elegir', 'Choose')}</a>
          </li>
        ))}
      </ul>
      <p className="fine">{t('Lista publicada por NovaFit Premium Doble Vía y Santos Dumont en octubre de 2026. En otras sucursales, consultá el precio por WhatsApp.', 'List published by NovaFit Premium Doble Vía and Santos Dumont in October 2026. For other branches, ask the price on WhatsApp.')}</p>
    </section>
  );
}
