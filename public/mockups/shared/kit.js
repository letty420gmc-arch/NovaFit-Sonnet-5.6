import { BRANCHES, SCHEDULE, PLANS, waUrl, mapsUrl, status, boliviaNow, toMin } from './data.js';
import { MOCKUPS } from './list.js';
export { BRANCHES, SCHEDULE, PLANS, waUrl, mapsUrl, status, boliviaNow, toMin };

export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
export const bs = (n) => `Bs ${n}`;
export const plan = (name) => PLANS.solo.find((p) => p.name === name);
export const state = (b) => status(b, boliviaNow(), 'es');
export const DISC = [
  ['Musculación','maquinas',1,'Aparatos y peso libre, a tu hora.'],['CrossFit','funcional',1,'Fuerza y resistencia en grupo.'],
  ['Funcional','funcional',1,'Movimiento real sobre césped.'],['Calistenia','calistenia',0,'Tu peso, una barra y paciencia.'],
  ['Boxeo','combate',1,'Guardia, pies y manos.'],['Kickboxing','combate',1,'Puños y patadas por rounds.'],
  ['MMA','combate',1,'De pie y en el suelo.'],['Zumba','zumba',1,'Una hora de baile que se pasa volando.'],
  ['Bailoterapia','baile',1,'Bailar para soltar el estrés.'],['Aeróbicos','baile',1,'Ritmo constante, pulso arriba.'],
  ['Hyrox','sede-moscu',0,'Carrera y estaciones de fuerza.'],['Cardio','pink',0,'Para calentar o rematar.'],
].map(([name, file, vid, text]) => ({ name, text, img: `/media/${file}.webp`, video: vid ? `/media/${file}.mp4` : null }));
export const video = (file, cls = '') => `<video class="${cls}" src="/media/${file}.mp4" poster="/media/${file}.webp" muted loop playsinline ${still ? '' : 'autoplay'} preload="metadata" aria-hidden="true"></video>`;

export const header = (extra = '') => document.body.prepend(h(`<div class="top"><span class="logo"><img src="/brand/nf.svg" alt=""><img src="/brand/wordmark.svg" alt="NovaFit"></span>${extra || '<button class="go" data-book>Reservar</button>'}</div>`));

// One WhatsApp sheet for every concept: message first, then the branch.
let dlg;
export function book(msg = 'Quiero empezar a entrenar.') {
  dlg?.remove();
  dlg = h(`<dialog class="book"><header><h2>¿A qué sucursal?</h2><button aria-label="Cerrar">×</button></header><p class="msg"></p>${BRANCHES.map((b) => `<a target="_blank" rel="noreferrer" href="${waUrl(b.phone, `Hola NovaFit ${b.name}. ${msg}`)}"><b>${b.name}</b><span>${b.zone}<br>${state(b).label}</span></a>`).join('')}</dialog>`);
  dlg.querySelector('.msg').textContent = `Hola NovaFit. ${msg}`;
  dlg.querySelector('button').onclick = () => dlg.close();
  document.body.append(dlg);
  dlg.showModal();
}
addEventListener('click', (e) => { const t = e.target.closest('[data-book]'); if (t) book(t.dataset.book || undefined); });

const slug = location.pathname.split('/').pop().replace('.html', '');
const i = MOCKUPS.findIndex((m) => m[0] === slug);
if (i >= 0 && !new URLSearchParams(location.search).has('clean')) {
  const at = (k) => MOCKUPS[(k + MOCKUPS.length) % MOCKUPS.length][0];
  document.body.append(h(`<nav class="mk-nav" aria-label="Mockups"><a href="${at(i - 1)}.html" aria-label="Anterior">‹</a><a href="/mockups">Mockups</a><a href="${at(i + 1)}.html" aria-label="Siguiente">›</a></nav>`));
}
