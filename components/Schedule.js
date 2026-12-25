'use client';
import { useEffect, useState } from 'react';
import { BRANCHES, SCHEDULE, boliviaNow, toMin, status } from '../lib/data';

const TURNS = [['Mañana', 0, 720], ['Tarde', 720, 1080], ['Noche', 1080, 1440]];

export default function Schedule() {
  const [branch, setBranch] = useState('doblevia');
  const [filter, setFilter] = useState('Todas');
  const [now, setNow] = useState(null);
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
        <h2>Clases <em>de hoy</em></h2>
        <p>Elegí sede y disciplina. {live ? 'Lo que está en amarillo se está entrenando ahora.' : 'Horario regular de clases.'}</p>
      </div>
      <div className="tabs" role="group" aria-label="Sucursal">
        {['doblevia', 'dumont'].map((id) => (
          <button key={id} type="button" className={branch === id ? 'on' : ''} aria-pressed={branch === id}
            onClick={() => { setBranch(id); setFilter('Todas'); }}>{BRANCHES.find((b) => b.id === id).name}</button>
        ))}
      </div>
      <div className="chips" role="group" aria-label="Disciplina">
        {names.map((n) => <button key={n} type="button" className={filter === n ? 'on' : ''} aria-pressed={filter === n} onClick={() => setFilter(n)}>{n}</button>)}
      </div>
      <div className="turns">
        {TURNS.map(([label, a, b]) => {
          const items = list.filter((c) => toMin(c.start) >= a && toMin(c.start) < b);
          return (
            <div key={label} className="turn">
              <h3>{label}</h3>
              {items.length === 0 && <p className="none">Sin clases de {filter.toLowerCase()} en este turno.</p>}
              <ol>
                {items.map((c) => {
                  const isLive = live && now.min >= toMin(c.start) && now.min < toMin(c.end);
                  return (
                    <li key={c.name + c.start} className={isLive ? 'live' : ''}>
                      <time>{c.start}</time><span>{c.name}</span>
                      <small>{isLive ? 'Ahora' : `hasta ${c.end}`}</small>
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })}
      </div>
      <p className="fine">Las clases pueden variar por día y feriados. La sala de musculación funciona en todo el horario de atención.</p>
    </section>
  );
}
