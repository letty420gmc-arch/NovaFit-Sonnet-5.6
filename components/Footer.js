'use client';
import { useLang } from './Lang';
import Icon from './Icons';
import { BRANCHES, SOCIALS, EMAIL } from '../lib/data';

export default function Footer() {
  const { lang, t } = useLang();
  return (
    <footer className="foot">
      <img src="/brand/wordmark.svg" alt="NovaFit" className="foot-word" />
      <ul>
        {BRANCHES.map((b) => {
          const s = SOCIALS.find((x) => x.id === b.id) || {};
          return (
            <li key={b.id} data-reveal>
              <strong>{b.name}</strong><span>{lang === 'en' ? b.zoneEn : b.zone}</span>
              <div className="social">
                <a href={`https://wa.me/591${b.phone}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${b.name} ${b.phone}`}><Icon name="wa" /></a>
                {s.ig && <a href={s.ig} target="_blank" rel="noreferrer" aria-label={`Instagram ${b.name}`}><Icon name="ig" /></a>}
                {s.fb && <a href={s.fb} target="_blank" rel="noreferrer" aria-label={`Facebook ${b.name}`}><Icon name="fb" /></a>}
              </div>
              <a href={`https://wa.me/591${b.phone}`} target="_blank" rel="noreferrer">{b.phone}</a>
            </li>
          );
        })}
      </ul>
      <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
      <p>{t('Santa Cruz de la Sierra, Bolivia. Precios y horarios sujetos a cambios; confirmalos con tu sucursal.', 'Santa Cruz de la Sierra, Bolivia. Prices and hours may change; please confirm with your branch.')}</p>
    </footer>
  );
}
