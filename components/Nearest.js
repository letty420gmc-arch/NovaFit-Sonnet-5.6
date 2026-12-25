'use client';
import { useState } from 'react';
import { useLang } from './Lang';
import Icon from './Icons';
import { BRANCHES, distanceKm, mapsUrl, waUrl, boliviaNow, status } from '../lib/data';

export default function Nearest() {
  const { lang, t } = useLang();
  const [state, setState] = useState('idle'); // idle | busy | found | denied
  const [list, setList] = useState([]);
  const [id, setId] = useState('');

  function locate() {
    if (!navigator.geolocation) return setState('denied');
    setState('busy');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const here = { lat: coords.latitude, lon: coords.longitude };
        const sorted = BRANCHES.map((b) => ({ id: b.id, km: distanceKm(here, b) })).sort((a, b) => a.km - b.km);
        setList(sorted); setId(sorted[0].id); setState('found');
      },
      () => setState('denied'),
      { timeout: 10000, maximumAge: 300000 },
    );
  }

  const b = BRANCHES.find((x) => x.id === id);
  const km = list.find((x) => x.id === id)?.km;
  const s = b && status(b, boliviaNow(), lang);

  return (
    <section className="nearest" id="cerca">
      <div data-reveal>
        <h2>{t('Hablá con tu', 'Chat with your')} <em>{t('sucursal', 'branch')}</em></h2>
        <p>{t('Encontramos la más cercana y te abrimos el WhatsApp. Tu ubicación no sale de tu teléfono ni se guarda.', 'We find the closest one and open WhatsApp. Your location stays on your device and is not stored.')}</p>
      </div>
      <div className="nearest-box" data-reveal>
        <button type="button" className="btn" onClick={locate} disabled={state === 'busy'}>
          {state === 'busy' ? t('Buscando...', 'Searching...') : t('Usar mi ubicación', 'Use my location')}
        </button>
        <label>{t('O elegí tu sucursal', 'Or pick your branch')}
          <select value={id} onChange={(e) => setId(e.target.value)}>
            <option value="" disabled>{t('Elegir', 'Choose')}</option>
            {BRANCHES.map((x) => <option key={x.id} value={x.id}>{x.name} ({lang === 'en' ? x.zoneEn : x.zone})</option>)}
          </select>
        </label>
        <div aria-live="polite">
          {state === 'denied' && <p className="nearest-note">{t('No pudimos leer tu ubicación. Elegí la sucursal en la lista.', "We couldn't read your location. Pick a branch from the list.")}</p>}
          {b && (
            <div className="nearest-result" key={b.id}>
              <h3>{b.name}</h3>
              <p>{km != null && <b>{km < 10 ? km.toFixed(1) : Math.round(km)} km {t('en línea recta', 'as the crow flies')}. </b>}{s.label}. {lang === 'en' ? b.addressEn : b.address}</p>
              <div className="actions">
                <a className="btn btn-wa" href={waUrl(b.phone, t(`Hola NovaFit ${b.name}, quiero empezar a entrenar. ¿Me pasan información?`, `Hi NovaFit ${b.name}, I want to start training. Can you send me information?`))} target="_blank" rel="noreferrer"><Icon name="wa" />WhatsApp</a>
                <a className="btn btn-ghost" href={mapsUrl(b)} target="_blank" rel="noreferrer">{t('Cómo llegar', 'Directions')}</a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
