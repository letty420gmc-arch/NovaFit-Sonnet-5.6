'use client';
import { useEffect, useState } from 'react';
import { BRANCHES, PLANS, waUrl } from '../lib/data';

const NAMES = ['Todavía no sé', 'Promo Navideña', ...[...PLANS.solo, ...PLANS.amigos, ...PLANS.mega].map((p) => p.name)];

export default function Join() {
  const [name, setName] = useState('');
  const [branch, setBranch] = useState('doblevia');
  const [plan, setPlan] = useState(NAMES[0]);
  useEffect(() => {
    const on = (e) => setPlan(e.detail);
    addEventListener('nf-plan', on);
    return () => removeEventListener('nf-plan', on);
  }, []);
  const b = BRANCHES.find((x) => x.id === branch);
  const message = `Hola NovaFit ${b.name}${name.trim() ? `, soy ${name.trim()}` : ''}. ${plan === NAMES[0] ? 'Quiero empezar a entrenar y saber qué plan me conviene.' : `Me interesa el plan ${plan}.`}`;

  return (
    <section className="join" id="inscribite">
      <img src="/media/pink.webp" alt="" className="join-photo" loading="lazy" />
      <form onSubmit={(e) => { e.preventDefault(); window.open(waUrl(b.phone, message), '_blank', 'noopener'); }}>
        <h2>Tu primer día <em>empieza acá</em></h2>
        <p>Completá esto y te abrimos WhatsApp con el mensaje listo para tu sucursal.</p>
        <label>Tu nombre<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" placeholder="Opcional" /></label>
        <label>Sucursal<select value={branch} onChange={(e) => setBranch(e.target.value)}>{BRANCHES.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
        <label>Plan<select value={plan} onChange={(e) => setPlan(e.target.value)}>{NAMES.map((n) => <option key={n}>{n}</option>)}</select></label>
        <blockquote>{message}</blockquote>
        <button type="submit" className="btn">Enviar por WhatsApp</button>
      </form>
    </section>
  );
}
