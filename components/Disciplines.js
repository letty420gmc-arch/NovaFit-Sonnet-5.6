'use client';
import { useState } from 'react';
import Video from './Video';
import { DISCIPLINES } from '../lib/data';

export default function Disciplines() {
  const [on, setOn] = useState(1);
  return (
    <section className="disc" id="disciplinas">
      <div className="head" data-reveal>
        <h2>Elegí cómo <em>sudar</em></h2>
        <p>Cada plan incluye aparatos, cardio y una disciplina a elección.</p>
      </div>
      <div className="panels" data-reveal>
        {DISCIPLINES.map((d, i) => (
          <button key={d.id} type="button" className={`panel ${on === i ? 'on' : ''}`} aria-pressed={on === i}
            onClick={() => setOn(i)} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
            <Video name={d.video} />
            <span className="panel-body">
              <span className="panel-name">{d.name}</span>
              <span className="panel-text">{d.text}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
