'use client';
import { useState } from 'react';
import Link from 'next/link';
import Video from './Video';
import { ALL } from '../lib/disciplines';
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
          <div key={d.id} className={`panel ${on === i ? 'on' : ''}`} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
            <Video name={d.video} />
            <button type="button" className="panel-hit" aria-expanded={on === i} aria-label={lang === 'en' ? d.nameEn : d.name} onClick={() => setOn(i)} />
            <span className="panel-body">
              <span className="panel-name">{lang === 'en' ? d.nameEn : d.name}</span>
              <span className="panel-text">{lang === 'en' ? d.textEn : d.text}</span>
              {on === i && <Link className="panel-link" href={`/disciplinas/${d.slug}`}>{t('Ver disciplina', 'See discipline')}</Link>}
            </span>
          </div>
        ))}
      </div>
      <ul className="all-disc" data-reveal>
        {ALL.map((d) => <li key={d.slug}><Link href={`/disciplinas/${d.slug}`}>{lang === 'en' ? d.nameEn : d.name}</Link></li>)}
      </ul>
    </section>
  );
}
