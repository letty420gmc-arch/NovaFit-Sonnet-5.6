'use client';
import { useEffect, useState } from 'react';
import { PLANS, PROMO } from '../lib/data';

const TABS = [['solo', 'Para mí'], ['amigos', 'Con amigos'], ['mega', 'Todas las sedes']];
const pick = (name) => dispatchEvent(new CustomEvent('nf-plan', { detail: name }));

export default function Plans() {
  const [tab, setTab] = useState('solo');
  const [promo, setPromo] = useState(false);
  useEffect(() => setPromo(Date.now() < Date.parse(PROMO.ends)), []);

  return (
    <section className="plans" id="planes">
      <div className="head head-line" data-reveal>
        <h2>Precios <em>a la vista</em></h2>
        <p>En bolivianos. Todos los planes incluyen aparatos, cardio y una disciplina a elección.</p>
      </div>

      {promo && (
        <a className="promo" href="#inscribite" onClick={() => pick('Promo Navideña')} data-reveal>
          <strong>Promo Navideña, hasta el 26 de diciembre</strong>
          <span>Semestral <b>Bs {PROMO.semestral}</b></span>
          <span>Anual <b>Bs {PROMO.anual}</b></span>
          <span className="promo-go">La quiero</span>
        </a>
      )}

      <div className="tabs" role="group" aria-label="Tipo de plan">
        {TABS.map(([k, t]) => <button key={k} type="button" className={tab === k ? 'on' : ''} aria-pressed={tab === k} onClick={() => setTab(k)}>{t}</button>)}
      </div>

      <ul className={`cards cards-${tab}`}>
        {PLANS[tab].map((p) => (
          <li key={p.name} className={p.star ? 'star' : ''}>
            <h3>{p.name}</h3>
            <p className="price"><small>Bs</small>{p.price}</p>
            <p>{p.note}</p>
            <a href="#inscribite" onClick={() => pick(p.name)}>Elegir</a>
          </li>
        ))}
      </ul>
      <p className="fine">Lista publicada por NovaFit Premium Doble Vía y Santos Dumont en octubre de 2026. En otras sucursales, consultá el precio por WhatsApp.</p>
    </section>
  );
}
