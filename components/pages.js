'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLang } from './Lang';
import Video from './Video';
import Gear3D from './Gear3D';
import Plans from './Plans';
import Schedule from './Schedule';
import Branches from './Branches';
import Nearest from './Nearest';
import Booking from './Booking';
import { BRANCHES, SOCIALS, PLANS, PROMO, SCHEDULE, CLASS_EN, boliviaNow, status, mapsUrl, waUrl, embedUrl } from '../lib/data';
import { ALL, bySlug, branchesOf, classesAt, poster } from '../lib/disciplines';

function PageHero({ title, lead, media, gear, photo, children }) {
  return (
    <section className="page-hero">
      <div className="page-media" data-parallax>
        {media?.video ? <Video name={media.video} eager /> : <img src={photo || `/media/${media.image}.webp`} alt="" />}
      </div>
      {gear && <Gear3D kind={gear} />}
      <div className="page-copy">
        <h1 style={{ '--n': Math.max(...title.split(' ').map((w) => w.length)) }}>{title.split(' ').map((w, i) => <span key={w + i}>{w}&nbsp;</span>)}</h1>
        {lead && <p>{lead}</p>}
        {children && <div className="actions">{children}</div>}
      </div>
    </section>
  );
}

function DisciplineCards({ list }) {
  const { lang } = useLang();
  return (
    <ul className="dcards">
      {list.map((d) => (
        <li key={d.slug} data-reveal>
          <Link href={`/disciplinas/${d.slug}`}>
            <img src={poster(d)} alt="" loading="lazy" />
            <span><strong>{lang === 'en' ? d.nameEn : d.name}</strong>{d.lead[lang === 'en' ? 1 : 0]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function DisciplineIndex() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t('Elegí tu disciplina', 'Pick your discipline')} media={{ video: 'funcional' }} gear="barbell"
        lead={t('Cada una tiene su página, con horarios y sucursales.', 'Each one has its own page, with times and branches.')} />
      <section className="block"><DisciplineCards list={ALL} /></section>
    </>
  );
}

export function Discipline({ slug }) {
  const { lang, t } = useLang();
  const d = bySlug(slug);
  const i = lang === 'en' ? 1 : 0;
  const name = lang === 'en' ? d.nameEn : d.name;
  const where = branchesOf(d);
  const timed = where.filter((b) => classesAt(d, b.id).length);
  return (
    <>
      <PageHero title={name} lead={d.lead[i]} media={d.media} gear={d.gear}>
        <Link className="btn" href={`/reservar?disciplina=${d.slug}`}>{t('Reservar', 'Book')}</Link>
        <a className="btn btn-ghost" href="#donde">{t('Ver horarios', 'See times')}</a>
      </PageHero>
      <section className="block two">
        <div data-reveal>
          <h2>{t('Así es', 'What a')} <em>{t('una clase', 'class is like')}</em></h2>
          <p className="big-p">{d.for[i]}</p>
        </div>
        <ul className="session">{d.session.map((s) => <li key={s[0]} data-reveal>{s[i]}</li>)}</ul>
      </section>
      <section className="block" id="donde">
        <div className="head" data-reveal>
          <h2>{t('Dónde y', 'Where and')} <em>{t('a qué hora', 'when')}</em></h2>
          <p>{timed.length ? t('Horario regular publicado. Puede variar según el día y en feriados.', 'Published regular timetable. It can vary by day and on holidays.') : d.slug === 'musculacion' || d.slug === 'cardio' ? t('Sin horario de clase: entrás durante todo el horario de atención.', 'No class times: come in any time the branch is open.') : t('El horario de clase no está publicado: consultalo por WhatsApp.', 'Class times are not published: ask on WhatsApp.')}</p>
        </div>
        <ul className="where">
          {where.map((b) => (
            <li key={b.id} data-reveal>
              <h3><Link href={`/sucursales/${b.id}`}>{b.name}</Link></h3>
              <p>{lang === 'en' ? b.addressEn : b.address}</p>
              {classesAt(d, b.id).length
                ? <div className="slots">{classesAt(d, b.id).map((c) => <span key={c.start}>{c.start} <small>{c.end}</small></span>)}</div>
                : <p className="dim">{d.slug === 'musculacion' || d.slug === 'cardio' ? `${t('Lunes a viernes', 'Monday to Friday')} ${b.hours[1].join(' - ')}` : t('Horario por WhatsApp', 'Times on WhatsApp')}</p>}
              <a className="link" href={waUrl(b.phone, t(`Hola NovaFit ${b.name}, quiero saber de ${name}.`, `Hi NovaFit ${b.name}, I would like to know about ${name}.`))} target="_blank" rel="noreferrer">WhatsApp {b.phone}</a>
            </li>
          ))}
        </ul>
        <p className="fine">{t('En las demás sucursales, preguntá si hay esta disciplina.', 'At the other branches, ask whether this discipline is offered.')}</p>
      </section>
      <section className="block">
        <div className="price-strip" data-reveal>
          <p><b>Bs {PLANS.solo[0].price}</b>{t('pase de un día', 'day pass')}</p>
          <p><b>Bs {PLANS.solo[3].price}</b>{t('mensual, con aparatos, cardio y una disciplina', 'monthly, with machines, cardio and one discipline')}</p>
          <Link className="btn" href="/planes">{t('Ver todos los precios', 'See all prices')}</Link>
        </div>
      </section>
      <section className="block">
        <h2>{t('Probá también', 'Also try')}</h2>
        <DisciplineCards list={[1, 2, 3].map((n) => ALL[(ALL.indexOf(d) + n) % ALL.length])} />
      </section>
    </>
  );
}

export function BranchIndex() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t('Siete sucursales', 'Seven branches')} media={{ image: 'sede-dumont' }}
        lead={t('Del 3er al 8vo anillo. Cada una con su página, su mapa y su WhatsApp.', 'From the 3rd to the 8th ring road. Each with its page, map and WhatsApp.')} />
      <Branches />
      <Nearest />
    </>
  );
}

export function Branch({ id }) {
  const { lang, t } = useLang();
  const b = BRANCHES.find((x) => x.id === id);
  const [now, setNow] = useState(null);
  useEffect(() => setNow(boliviaNow()), []);
  const s = now && status(b, now, lang);
  const social = SOCIALS.find((x) => x.id === id) || {};
  const here = ALL.filter((d) => branchesOf(d).includes(b));
  return (
    <>
      <PageHero title={b.name} lead={lang === 'en' ? b.addressEn : b.address} media={{ image: 'sede-doblevia' }} photo={b.photo || '/media/funcional.webp'}>
        <a className="btn" href={waUrl(b.phone, t(`Hola NovaFit ${b.name}, quiero información de los planes.`, `Hi NovaFit ${b.name}, I would like information about your plans.`))} target="_blank" rel="noreferrer">WhatsApp</a>
        <a className="btn btn-ghost" href={mapsUrl(b)} target="_blank" rel="noreferrer">{t('Cómo llegar', 'Directions')}</a>
      </PageHero>
      <section className="block two">
        <div data-reveal>
          <h2>{t('Horario de', 'Opening')} <em>{t('atención', 'hours')}</em></h2>
          {s && <p className={`state ${s.open ? 'open' : ''}`}>{s.label}{s.special ? t(' (horario de feriado)', ' (holiday hours)') : ''}</p>}
          <dl className="hours">
            {[[1, 'Lunes a viernes', 'Monday to Friday'], [6, 'Sábado', 'Saturday'], [0, 'Domingo', 'Sunday']].map(([n, es, en]) => <div key={n}><dt>{t(es, en)}</dt><dd>{b.hours[n] ? b.hours[n].join(t(' a ', ' to ')) : t('Cerrado', 'Closed')}</dd></div>)}
          </dl>
          <p className="fine">WhatsApp {b.phone}
            {social.ig && <> · <a href={social.ig} target="_blank" rel="noreferrer">Instagram</a></>}
            {social.fb && <> · <a href={social.fb} target="_blank" rel="noreferrer">Facebook</a></>}
          </p>
        </div>
        <div data-reveal>
          <iframe key={lang} className="gmap" src={embedUrl(b, lang)} title={`Google Maps: NovaFit ${b.name}`} loading="lazy" allowFullScreen />
          {(b.id === 'plan3000' || b.id.startsWith('express')) && <p className="fine">{t('Ubicación aproximada: confirmala por WhatsApp.', 'Approximate location: confirm it on WhatsApp.')}</p>}
        </div>
      </section>
      {SCHEDULE[id] && (
        <section className="block">
          <h2 data-reveal>{t('Clases en', 'Classes at')} <em>{b.name}</em></h2>
          <ul className="table">{SCHEDULE[id].map((c) => <li key={c.name + c.start}><time>{c.start} - {c.end}</time><span>{lang === 'en' ? CLASS_EN[c.name] || c.name : c.name}</span></li>)}</ul>
        </section>
      )}
      <section className="block">
        <h2 data-reveal>{t('Qué podés', 'What you can')} <em>{t('entrenar acá', 'train here')}</em></h2>
        {here.length
          ? <DisciplineCards list={here} />
          : <p className="big-p">{t('Esta sucursal todavía no publicó sus disciplinas. Preguntá por WhatsApp.', "This branch hasn't published its disciplines yet. Ask on WhatsApp.")}</p>}
      </section>
    </>
  );
}

export function PlansPage() {
  const { t } = useLang();
  const [promo, setPromo] = useState(false);
  useEffect(() => setPromo(Date.now() < Date.parse(PROMO.ends)), []);
  return (
    <>
      <PageHero title={t('Planes y precios', 'Plans and prices')} media={{ video: 'hierro' }} gear="plate"
        lead={t('En bolivianos, sin letra chica escondida.', 'In bolivianos, with nothing hidden.')} />
      <Plans />
      {promo && (
        <section className="block">
          <h2 data-reveal>{t('La promo,', 'The promo,')} <em>{t('sede por sede', 'branch by branch')}</em></h2>
          <ul className="table">{BRANCHES.filter((b) => PROMO.semestralAt.includes(b.id)).map((b) => <li key={b.id}><time>{b.name}</time><span>{t('Semestral', '6 months')} Bs {PROMO.semestral}{PROMO.anualAt.includes(b.id) && ` · ${t('Anual', 'Annual')} Bs ${PROMO.anual}`}</span></li>)}</ul>
          <p className="fine">{t('Según los afiches publicados hasta el 26 de diciembre de 2026. En otras sucursales, confirmá por WhatsApp.', 'As shown on the posters published up to 26 December 2026. At other branches, confirm on WhatsApp.')}</p>
        </section>
      )}
      <section className="block two">
        <div data-reveal><h2>{t('Para los', 'For the')} <em>{t('más chicos', 'kids')}</em></h2></div>
        <p className="big-p" data-reveal>{t('Clases vacacionales de diciembre a Bs 150: boxeo en Doble Vía de 16:00 a 17:00 y MMA en Santos Dumont de 9:00 a 10:00.', 'December holiday classes for Bs 150: boxing at Doble Vía 16:00 to 17:00 and MMA at Santos Dumont 9:00 to 10:00.')}</p>
      </section>
    </>
  );
}

export function SchedulePage() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t('Horarios de clases', 'Class times')} media={{ video: 'zumba' }} gear="kettlebell"
        lead={t('Doble Vía y Santos Dumont publican su grilla. En las demás sedes, preguntá por WhatsApp.', 'Doble Vía and Santos Dumont publish their timetables. For other branches, ask on WhatsApp.')} />
      <Schedule />
    </>
  );
}

export function BookPage() { return <Booking page />; }
