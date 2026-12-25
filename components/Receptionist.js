'use client';
import { useEffect, useRef, useState } from 'react';
import { useLang } from './Lang';
import Icon from './Icons';
import { localAnswer } from '../lib/receptionist';

export default function Receptionist() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const branch = useRef();
  const log = useRef(null);
  const input = useRef(null);
  const launcher = useRef(null);

  useEffect(() => {
    const show = () => setOpen(true);
    addEventListener('nf-chat', show);
    return () => removeEventListener('nf-chat', show);
  }, []);
  useEffect(() => { if (open && matchMedia('(pointer: fine)').matches) input.current?.focus(); }, [open]);
  useEffect(() => { const el = log.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }); }, [msgs, busy, open]);

  const close = () => { setOpen(false); launcher.current?.focus(); };

  async function send(text) {
    const content = text.trim();
    if (!content || busy) return;
    const next = [...msgs, { role: 'user', content }];
    setMsgs(next); setDraft(''); setBusy(true);
    let data;
    try {
      const res = await fetch('/api/recepcion', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lang, branch: branch.current, messages: next.map(({ role, content: c }) => ({ role, content: c })) }) });
      if (!res.ok) throw new Error(res.status);
      data = await res.json();
    } catch {
      data = localAnswer(content, lang, branch.current);
    }
    branch.current = data.branch;
    setMsgs((m) => [...m, { role: 'assistant', content: data.text, actions: data.actions }]);
    setBusy(false);
  }

  const quick = [t('¿Cuánto cuesta el mensual?', 'How much is monthly?'), t('¿Qué está abierto ahora?', 'What is open now?'), t('¿Hay promos?', 'Any promos?'), t('Horarios de Zumba', 'Zumba times'), t('Sucursal más cercana', 'Nearest branch')];

  return (
    <>
      <button ref={launcher} type="button" className={`chat-fab ${open ? 'hidden' : ''}`} onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open}>
        <Icon name="chat" size={24} /><span>{t('Recepción', 'Front desk')}</span>
      </button>
      {open && (
        <section className="chat" role="dialog" aria-label={t('Recepción NovaFit', 'NovaFit front desk')} onKeyDown={(e) => e.key === 'Escape' && close()}>
          <header>
            <img src="/brand/nf.svg" alt="" />
            <div><strong>{t('Recepción NovaFit', 'NovaFit front desk')}</strong><span>{t('Asistente virtual, las 24 horas', 'Virtual assistant, 24 hours')}</span></div>
            <button type="button" onClick={close} aria-label={t('Cerrar', 'Close')}><Icon name="close" /></button>
          </header>
          <div className="chat-log" ref={log} role="log" aria-live="polite">
            <p className="bubble bot">{t('¡Hola! Soy la recepción virtual de NovaFit. Preguntame por precios, promos, horarios, clases o sucursales.', "Hi! I'm NovaFit's virtual front desk. Ask me about prices, promos, opening hours, classes or branches.")}</p>
            {msgs.map((m, i) => (
              <div key={i} className={`turn-msg ${m.role === 'user' ? 'me' : 'bot'}`}>
                <p className={`bubble ${m.role === 'user' ? 'me' : 'bot'}`}>{m.content}</p>
                {m.actions?.length > 0 && (
                  <div className="chat-actions">
                    {m.actions.map((a) => a.href.startsWith('#')
                      ? <a key={a.href + a.label} href={a.href} onClick={() => setOpen(false)}>{a.label}</a>
                      : <a key={a.href + a.label} href={a.href} target="_blank" rel="noreferrer">{a.label}</a>)}
                  </div>
                )}
              </div>
            ))}
            {busy && <p className="bubble bot typing" aria-label={t('Escribiendo', 'Typing')}><i /><i /><i /></p>}
          </div>
          <div className="chat-quick">{quick.map((q) => <button key={q} type="button" onClick={() => send(q)}>{q}</button>)}</div>
          <form onSubmit={(e) => { e.preventDefault(); send(draft); }}>
            <input ref={input} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={600} placeholder={t('Escribí tu pregunta', 'Type your question')} aria-label={t('Tu pregunta', 'Your question')} />
            <button type="submit" className="btn btn-sm" disabled={busy || !draft.trim()}>{t('Enviar', 'Send')}</button>
          </form>
        </section>
      )}
    </>
  );
}
