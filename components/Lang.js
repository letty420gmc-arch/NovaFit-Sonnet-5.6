'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const Ctx = createContext(null);
export const useLang = () => useContext(Ctx);

export default function LangProvider({ children }) {
  const [lang, setLang] = useState('es');
  useEffect(() => {
    const q = new URLSearchParams(location.search).get('lang');
    let saved;
    try { saved = localStorage.getItem('nf-lang'); } catch {}
    if ((q || saved) === 'en') setLang('en');
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'es-BO';
    document.title = lang === 'en' ? 'NovaFit | Gyms in Santa Cruz de la Sierra' : 'NovaFit | Gimnasios en Santa Cruz de la Sierra';
  }, [lang]);
  const value = useMemo(() => ({
    lang,
    t: (es, en) => (lang === 'en' ? en : es),
    setLang: (l) => { setLang(l); try { localStorage.setItem('nf-lang', l); } catch {} },
  }), [lang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang" role="group" aria-label={lang === 'en' ? 'Language' : 'Idioma'}>
      {['es', 'en'].map((l) => (
        <button key={l} type="button" lang={l} aria-pressed={lang === l} aria-label={l === 'es' ? 'Español' : 'English'} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
      ))}
      <span className="lang-thumb" data-on={lang} aria-hidden="true" />
    </div>
  );
}
