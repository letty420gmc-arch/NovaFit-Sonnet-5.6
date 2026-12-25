'use client';
import { useEffect, useState } from 'react';
import { BRANCHES, SCHEDULE, CLASS_EN, boliviaNow, toMin, status } from '../lib/data';
import { useLang } from './Lang';

const TURNS = [['Mañana', 'Morning', 0, 720], ['Tarde', 'Afternoon', 720, 1080], ['Noche', 'Evening', 1080, 1440]];

export default function Schedule() {
  const [branch, setBranch] = useState('doblevia');
  const [filter, setFilter] = useState('Todas');
  const [now, setNow] = useState(null);
  const { lang, t } = useLang();
  const cls = (n) => (n === 'Todas' ? t('Todas', 'All') : lang === 'en' ? CLASS_EN[n] || n : n);
  useEffect(() => {
    setNow(boliviaNow());
    const t = setInterval(() => setNow(boliviaNow()), 30000);
    return () => clearInterval(t);
  }, []);

  const all = SCHEDULE[branch];
  const names = ['Todas', ...new Set(all.map((c) => c.name))];
  const list = all.filter((c) => filter === 'Todas' || c.name === filter);
  const info = BRANCHES.find((b) => b.id === branch);
  // Class days are not published, so "live" is only shown on a normal open weekday.
  const live = now && now.day >= 1 && now.day <= 5 && !status(info, now).special;

  return (
    <section className="sched" id="horarios">
      <div className="head" data-reveal>
        <h2>{t('Clases', "Today's")} <em>{t('de hoy', 'classes')}</em></h2>
        <p>{t('Elegí sede y disciplina.', 'Pick a branch and a discipline.')} {live ? t('Lo que está en amarillo se está entrenando ahora.', 'Anything in yellow is being trained right now.') : t('Horario regular de clases.', 'Regular class timetable.')}</p>
      </div>
      <div className="tabs" role="group" aria-label={t('Sucursal', 'Branch')}>
        {['doblevia', 'dumont'].map((id) => (
          <button key={id} type="button" className={branch === id ? 'on' : ''} aria-pressed={branch === id}
            onClick={() => { setBranch(id); setFilter('Todas'); }}>{BRANCHES.find((b) => b.id === id).name}</button>
        ))}
      </div>
      <div className="chips" role="group" aria-label={t('Disciplina', 'Discipline')}>
        {names.map((n) => <button key={n} type="button" className={filter === n ? 'on' : ''} aria-pressed={filter === n} onClick={() => setFilter(n)}>{cls(n)}</button>)}
      </div>
      <div className="turns" key={branch + filter}>
        {TURNS.map(([es, en, a, b]) => {
          const items = list.filter((c) => toMin(c.start) >= a && toMin(c.start) < b);
          return (
            <div key={es} className="turn">
              <h3>{t(es, en)}</h3>
              {items.length === 0 && <p className="none">{t(`Sin clases de ${filter.toLowerCase()} en este turno.`, `No ${cls(filter).toLowerCase()} classes at this time of day.`)}</p>}
              <ol>
                {items.map((c, i) => {
                  const isLive = live && now.min >= toMin(c.start) && now.min < toMin(c.end);
                  return (
                    <li key={c.name + c.start} className={isLive ? 'live' : ''} style={{ '--i': i }}>
                      <time>{c.start}</time><span>{cls(c.name)}</span>
                      <small>{isLive ? t('Ahora', 'Now') : t(`hasta ${c.end}`, `to ${c.end}`)}</small>
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })}
      </div>
      <p className="fine">{t('Las clases pueden variar por día y feriados. La sala de musculación funciona en todo el horario de atención.', 'Classes can vary by day and on holidays. The weights floor is open for all opening hours.')}</p>
    </section>
  );
}
