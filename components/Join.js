'use client';
import { useEffect, useState } from 'react';
import { BRANCHES, PLANS, PROMO, waUrl } from '../lib/data';
import { useLang } from './Lang';

const ALL = [...PLANS.solo, ...PLANS.amigos, ...PLANS.mega];
const UNSURE = 'unsure';
const PROMO_NAME = 'Promo Navideña';

export default function Join() {
  const [name, setName] = useState('');
  const [branch, setBranch] = useState('doblevia');
  const [plan, setPlan] = useState(UNSURE);
  const [promo, setPromo] = useState(false);
  const { lang, t } = useLang();
  useEffect(() => setPromo(Date.now() < Date.parse(PROMO.ends)), []);
  const label = (n) => (n === UNSURE ? t('Todavía no sé', 'Not sure yet') : n === PROMO_NAME ? t(PROMO_NAME, 'Christmas promo') : lang === 'en' ? ALL.find((p) => p.name === n).en : n);
  const names = [UNSURE, ...(promo ? [PROMO_NAME] : []), ...ALL.map((p) => p.name)];
  useEffect(() => {
    const on = (e) => setPlan(e.detail);
    addEventListener('nf-plan', on);
    return () => removeEventListener('nf-plan', on);
  }, []);
  const b = BRANCHES.find((x) => x.id === branch);
  const who = name.trim();
  const message = t(
    `Hola NovaFit ${b.name}${who ? `, soy ${who}` : ''}. ${plan === UNSURE ? 'Quiero empezar a entrenar y saber qué plan me conviene.' : `Me interesa el plan ${label(plan)}.`}`,
    `Hi NovaFit ${b.name}${who ? `, I'm ${who}` : ''}. ${plan === UNSURE ? 'I want to start training and find the right plan.' : `I'm interested in the ${label(plan)} plan.`}`,
  );

  return (
    <section className="join" id="inscribite">
      <img src="/media/pink.webp" alt="" className="join-photo" loading="lazy" />
      <form onSubmit={(e) => { e.preventDefault(); window.open(waUrl(b.phone, message), '_blank', 'noopener'); }}>
        <h2>{t('Tu primer día', 'Your first day')} <em>{t('empieza acá', 'starts here')}</em></h2>
        <p>{t('Completá esto y te abrimos WhatsApp con el mensaje listo para tu sucursal.', 'Fill this in and we open WhatsApp with the message ready for your branch.')}</p>
        <label>{t('Tu nombre', 'Your name')}<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" placeholder={t('Opcional', 'Optional')} /></label>
        <label>{t('Sucursal', 'Branch')}<select value={branch} onChange={(e) => setBranch(e.target.value)}>{BRANCHES.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
        <label>Plan<select value={plan} onChange={(e) => setPlan(e.target.value)}>{names.map((n) => <option key={n} value={n}>{label(n)}</option>)}</select></label>
        <blockquote>{message}</blockquote>
        <button type="submit" className="btn">{t('Enviar por WhatsApp', 'Send on WhatsApp')}</button>
      </form>
    </section>
  );
}
