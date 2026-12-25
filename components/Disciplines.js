'use client';
import { useState } from 'react';
import Video from './Video';
import { DISCIPLINES } from '../lib/data';
import { useLang } from './Lang';

export default function Disciplines() {
  const [on, setOn] = useState(1);
  const { lang, t } = useLang();
  return (
    <section className="disc" id="disciplinas">
      <div className="head" data-reveal>
        <h2>{t('Elegí cómo', 'Pick how to')} <em>{t('sudar', 'sweat')}</em></h2>
        <p>{t('Cada plan incluye aparatos, cardio y una disciplina a elección.', 'Every plan includes machines, cardio and one discipline of your choice.')}</p>
      </div>
      <div className="panels" data-reveal>
        {DISCIPLINES.map((d, i) => (
          <button key={d.id} type="button" className={`panel ${on === i ? 'on' : ''}`} aria-pressed={on === i}
            onClick={() => setOn(i)} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
            <Video name={d.video} />
            <span className="panel-body">
              <span className="panel-name">{lang === 'en' ? d.nameEn : d.name}</span>
              <span className="panel-text">{lang === 'en' ? d.textEn : d.text}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
