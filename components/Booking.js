'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { BRANCHES, PLANS, PROMO, SPECIAL, boliviaNow, toMin, waUrl } from '../lib/data';
import { ALL, bySlug, branchesOf, classesAt } from '../lib/disciplines';
import { useLang } from './Lang';
import Icon from './Icons';

const PLAN_LIST = [...PLANS.solo, ...PLANS.amigos, ...PLANS.mega];
const PROMO_NAME = 'Promo Navideña';
const BANDS = [['Por la mañana', 'In the morning', 0, 720], ['Por la tarde', 'In the afternoon', 720, 1080], ['Por la noche', 'In the evening', 1080, 1440]];
const STEPS = [['¿Qué querés entrenar?', 'What do you want to train?'], ['¿En qué sucursal?', 'Which branch?'], ['¿Cuándo venís?', 'When are you coming?'], ['¿Qué plan te interesa?', 'Which plan interests you?'], ['¿Cómo te llamás?', "What's your name?"]];

// The next days a branch is open, in Bolivian time.
function openDays(branch, lang) {
  const out = [];
  for (let i = 0; i < 9 && out.length < 6; i += 1) {
    const date = new Date(Date.now() + i * 86400e3);
    const at = boliviaNow(date);
    const range = SPECIAL[at.md] || branch.hours[at.day];
    if (!range || (i === 0 && at.min >= toMin(range[1]) - 60)) continue;
    const label = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'es-BO', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'America/La_Paz' }).format(date);
    // Exact class times only apply to a normal weekday.
    out.push({ key: at.md, label, range, after: i === 0 ? at.min : 0, weekday: at.day >= 1 && at.day <= 5 && !SPECIAL[at.md] });
  }
  return out;
}

export default function Booking({ page = false }) {
  const { lang, t } = useLang();
  const path = usePathname();
  const [, kind, slug] = path.split('/');
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState({ disc: kind === 'disciplinas' && slug ? slug : '', branch: kind === 'sucursales' && slug ? slug : '', day: '', time: '', plan: '', name: '' });
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    const q = new URLSearchParams(location.search);
    const from = { disc: bySlug(q.get('disciplina'))?.slug, branch: BRANCHES.find((b) => b.id === q.get('sede'))?.id, plan: q.get('plan') };
    setPick((p) => ({ ...p, ...Object.fromEntries(Object.entries(from).filter(([, v]) => v)) }));
    const onPlan = (e) => { setPick((p) => ({ ...p, plan: e.detail })); setStep(0); };
    addEventListener('nf-plan', onPlan);
    return () => removeEventListener('nf-plan', onPlan);
  }, []);

  const disc = bySlug(pick.disc);
  const branch = BRANCHES.find((b) => b.id === pick.branch);
  const confirmed = disc ? branchesOf(disc) : BRANCHES;
  const days = ready && branch ? openDays(branch, lang) : [];
  const day = days.find((d) => d.key === pick.day);
  let times = [];
  if (day) {
    const from = Math.max(toMin(day.range[0]), day.after);
    const exact = disc && day.weekday ? [...new Set(classesAt(disc, branch.id).map((c) => c.start))].filter((s) => toMin(s) >= from && toMin(s) < toMin(day.range[1])) : [];
    times = exact.length
      ? exact.map((s) => ({ key: s, label: s }))
      : BANDS.filter(([, , a, b]) => b > from && a < toMin(day.range[1])).map(([es, en]) => ({ key: es, label: t(es, en) }));
  }
  const time = times.find((x) => x.key === pick.time);
  const promo = ready && Date.now() < Date.parse(PROMO.ends);
  const planName = (n) => (n === PROMO_NAME ? t(PROMO_NAME, 'Christmas promo') : lang === 'en' ? PLAN_LIST.find((p) => p.name === n)?.en || n : n);
  const discName = disc && (lang === 'en' ? disc.nameEn : disc.name);
  const who = pick.name.trim();

  const lines = [
    t(`Hola NovaFit${branch ? ` ${branch.name}` : ''}${who ? `, soy ${who}` : ''}.`, `Hi NovaFit${branch ? ` ${branch.name}` : ''}${who ? `, I'm ${who}` : ''}.`),
    discName ? t(`Quiero entrenar ${discName}.`, `I want to train ${discName}.`) : t('Quiero empezar a entrenar.', 'I want to start training.'),
    day && t(`Puedo ir el ${day.label}${time ? (time.label.includes(':') ? ` a las ${time.label}` : `, ${time.label.toLowerCase()}`) : ''}.`, `I can come on ${day.label}${time ? (time.label.includes(':') ? ` at ${time.label}` : `, ${time.label.toLowerCase()}`) : ''}.`),
    pick.plan && t(`Me interesa el plan ${planName(pick.plan)}.`, `I'm interested in the ${planName(pick.plan)} plan.`),
    t('¿Me confirman?', 'Can you confirm?'),
  ].filter(Boolean);

  const set = (patch, next) => { setPick((p) => ({ ...p, ...patch })); if (next) setStep((s) => Math.min(4, s + 1)); };
  const chip = (key, label, on, onClick, note) => <button key={key} type="button" className={on ? 'on' : ''} aria-pressed={on} onClick={onClick}>{label}{note && <small>{note}</small>}</button>;
  const H = page ? 'h1' : 'h2';

  return (
    <section className={`book ${page ? 'book-page' : ''}`} id="inscribite">
      <div className="book-flow">
        <H>{t('Reservá tu', 'Book your')} <em>{t('primera clase', 'first class')}</em></H>
        <div className="book-bar" role="progressbar" aria-label={t('Avance', 'Progress')} aria-valuemin={1} aria-valuemax={5} aria-valuenow={step + 1}><i style={{ width: `${(step + 1) * 20}%` }} /></div>
        <div className="book-step" key={step}>
          <h3>{t(...STEPS[step])}</h3>
          {step === 0 && <div className="book-chips">{ALL.map((d) => chip(d.slug, lang === 'en' ? d.nameEn : d.name, pick.disc === d.slug, () => set({ disc: d.slug, time: '' }, true)))}{chip('none', t('Todavía no sé', 'Not sure yet'), false, () => set({ disc: '', time: '' }, true))}</div>}
          {step === 1 && <div className="book-chips">{[...confirmed, ...BRANCHES.filter((b) => !confirmed.includes(b))].map((b) => chip(b.id, b.name, pick.branch === b.id, () => set({ branch: b.id, day: '', time: '' }, true), confirmed.includes(b) ? (lang === 'en' ? b.zoneEn : b.zone) : t('consultar disciplina', 'ask about this class')))}</div>}
          {step === 2 && (!branch ? <p>{t('Primero elegí una sucursal.', 'Pick a branch first.')}</p> : <>
            <div className="book-chips">{days.map((d) => chip(d.key, d.label, pick.day === d.key, () => set({ day: d.key, time: '' })))}</div>
            {day && <div className="book-chips">{times.map((x) => chip(x.key, x.label, pick.time === x.key, () => set({ time: x.key }, true)))}</div>}
          </>)}
          {step === 3 && <div className="book-chips">{[...(promo ? [PROMO_NAME] : []), ...PLAN_LIST.map((p) => p.name)].map((n) => chip(n, planName(n), pick.plan === n, () => set({ plan: n }, true), PLAN_LIST.find((p) => p.name === n) && `Bs ${PLAN_LIST.find((p) => p.name === n).price}`))}{chip('none', t('Que me asesoren', 'Help me choose'), false, () => set({ plan: '' }, true))}</div>}
          {step === 4 && <label>{t('Tu nombre (opcional)', 'Your name (optional)')}<input value={pick.name} onChange={(e) => set({ name: e.target.value })} autoComplete="given-name" maxLength={60} /></label>}
        </div>
        <div className="book-nav">
          {step > 0 && <button type="button" className="btn btn-ghost" onClick={() => setStep(step - 1)}>{t('Atrás', 'Back')}</button>}
          {step < 4 && <button type="button" className="btn" onClick={() => setStep(step + 1)}>{t('Siguiente', 'Next')}</button>}
        </div>
      </div>

      <div className="phone">
        <header><img src="/brand/nf.svg" alt="" /><div><strong>{branch ? `NovaFit ${branch.name}` : 'NovaFit'}</strong><span>{branch ? `+591 ${branch.phone}` : t('Elegí una sucursal', 'Pick a branch')}</span></div></header>
        <div className="phone-chat">
          <p className="phone-in">{t('¡Hola! Este es el mensaje que vas a enviar.', 'Hi! This is the message you are about to send.')}</p>
          <p className="phone-out" key={lines.join()}>{lines.join(' ')}</p>
        </div>
        {branch
          ? <a className="phone-send" href={waUrl(branch.phone, lines.join(' '))} target="_blank" rel="noreferrer"><Icon name="wa" />{t('Enviar por WhatsApp', 'Send on WhatsApp')}</a>
          : <button type="button" className="phone-send off" onClick={() => setStep(1)}>{t('Elegí sucursal para enviar', 'Pick a branch to send')}</button>}
        <small>{t('No es una reserva automática: la sucursal te confirma por WhatsApp.', 'This is not an automatic booking: the branch confirms on WhatsApp.')}</small>
      </div>
    </section>
  );
}
