// What the receptionist knows, and how it answers without a language model.
// Both the model prompt and the keyless answers are built from lib/data.js, so there is one source of truth.
import { BRANCHES, PLANS, PROMO, SCHEDULE, DISCIPLINES, SOCIALS, EMAIL, CLASS_EN, boliviaNow, status, mapsUrl, waUrl } from './data';

const DAYS = [['lunes a viernes', 'Monday to Friday', 1], ['sábado', 'Saturday', 6], ['domingo', 'Sunday', 0]];
const hoursText = (b, lang) => DAYS.map(([es, en, d]) => `${lang === 'en' ? en : es} ${b.hours[d] ? b.hours[d].join('-') : lang === 'en' ? 'closed' : 'cerrado'}`).join(', ');
const promoOn = (date) => date.getTime() < Date.parse(PROMO.ends);
const kidsOn = (date) => date.getTime() < Date.parse('2027-01-01T00:00:00-04:00');

export function facts(date = new Date()) {
  const L = [];
  L.push('NovaFit: gym franchise in the south zone of Santa Cruz de la Sierra, Bolivia. Seven branches. Prices are in bolivianos (Bs).', `Central email: ${EMAIL}`, '', 'BRANCHES');
  for (const b of BRANCHES) {
    const s = SOCIALS.find((x) => x.id === b.id) || {};
    L.push(`- ${b.name}: ${b.addressEn} (${b.zoneEn}). WhatsApp +591 ${b.phone}. Hours: ${hoursText(b, 'en')}. Map: ${mapsUrl(b)}. ${[s.ig && `Instagram: ${s.ig}`, s.fb && `Facebook: ${s.fb}`].filter(Boolean).join(' ')}`);
  }
  L.push('', 'Holiday hours, all branches: 24 and 31 December 05:00-16:00; 25 December and 1 January 09:00-14:00.');
  L.push('', 'PLANS (published by Premium Doble Vía and Premium Santos Dumont, October 2026; other branches may differ, so say to confirm by WhatsApp)');
  for (const p of [...PLANS.solo, ...PLANS.amigos, ...PLANS.mega]) L.push(`- ${p.name} (${p.en}): Bs ${p.price}. ${p.noteEn}.`);
  L.push('Every individual plan includes machines, cardio and one discipline of choice. Meganova gives access to all branches.');
  L.push(promoOn(date) ? `Christmas promo, valid through 26 December 2026: 6 months Bs ${PROMO.semestral}, annual Bs ${PROMO.anual}.` : 'The Christmas promo (6 months Bs 950, annual Bs 1650) ended on 26 December 2026. No other promo is published.');
  if (kidsOn(date)) L.push('December school-holiday kids classes, Bs 150: boxing at Premium Doble Vía 16:00-17:00; MMA at Premium Santos Dumont 09:00-10:00.');
  L.push('', 'DISCIPLINES: Zumba, dance fitness, CrossFit, functional, calisthenics, boxing, kickboxing, MMA (Santos Dumont), aerobics (Doble Vía), Hyrox (Premium Sur). Also machines, cardio and a snack bar.');
  for (const [id, list] of Object.entries(SCHEDULE)) {
    L.push(`Regular class times at ${BRANCHES.find((b) => b.id === id).name}: ${list.map((c) => `${CLASS_EN[c.name] || c.name} ${c.start}-${c.end}`).join('; ')}.`);
  }
  L.push('Class timetables of the other branches are not published. Which weekdays each class runs is not published either.');
  L.push('NOT PUBLISHED (do not guess): age limits, parking, showers, lockers, payment methods, sign-up fee, freezing or cancelling a plan, personal trainer prices.');
  return L.join('\n');
}

export const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const ALIASES = [
  ['express-sanpedro', /san ?pedro/], ['express-dumont', /express/], ['doblevia', /doble ?via|3er anillo|third ring|3rd ring/],
  ['dumont', /dumont/], ['sur', /\b(premium sur|sucursal sur|sede sur|zona sur premium|ventura|sur branch|premium south|south branch)\b|^sur\b/],
  ['plan3000', /plan ?3000|plan tres mil|paurito/], ['moscu', /mosc(u|ow)|8vo anillo|eighth ring|8th ring/],
];
const findBranch = (q) => BRANCHES.find((b) => b.id === ALIASES.find(([, re]) => re.test(q))?.[0]);
const CLASSES = [
  [/zumba/, ['Zumba']], [/cross ?fit/, ['CrossFit']], [/funcional|functional/, ['Funcional']], [/calist|calisth/, ['Calistenia']],
  [/kick/, ['Kickboxing', 'Kickboxing y boxeo']], [/box/, ['Boxeo', 'Kickboxing y boxeo']], [/\bmma\b|artes marciales|martial/, ['MMA']],
  [/aerob/, ['Aeróbicos']], [/bailo|baile|danc/, ['Bailoterapia']],
];

// Returns { text, actions: [{ label, href }], branch } in the visitor's language.
export function localAnswer(question, lang, previousBranch, date = new Date()) {
  const q = norm(question);
  const t = (es, en) => (lang === 'en' ? en : es);
  const now = boliviaNow(date);
  const named = findBranch(q);
  const b = named || BRANCHES.find((x) => x.id === previousBranch);
  const wa = (br, msg) => ({ label: `WhatsApp ${br.name}`, href: waUrl(br.phone, msg || t(`Hola NovaFit ${br.name}, tengo una consulta.`, `Hi NovaFit ${br.name}, I have a question.`)) });
  const map = (br) => ({ label: t('Ver en Google Maps', 'Open in Google Maps'), href: mapsUrl(br) });
  const askBranch = () => wa(b || BRANCHES[0]);
  const reply = (text, actions = [], branch = b?.id) => ({ text, actions, branch });
  // "Plan 3000" is a branch name, not a question about plans.
  const intent = q.replace(/plan ?3000|plan tres mil/g, ' ');
  const has = (re) => re.test(intent);

  if (has(/parqueo|estacion|parking|ducha|shower|casillero|locker|edad|\bage\b|anos tiene|tarjeta|\bqr\b|pago|payment|pay\b|matricula|congel|freez|cancel|entrenador personal|personal train/)) {
    return reply(t('Ese dato no está publicado, así que prefiero no inventarlo. La sucursal te lo confirma por WhatsApp.', "That isn't published, so I won't guess. The branch can confirm it on WhatsApp."), [askBranch()]);
  }
  if (has(/nino|kid|child|infantil|hijo/)) {
    return kidsOn(date)
      ? reply(t('En las vacaciones de diciembre hay clases para niños a Bs 150: boxeo en Doble Vía de 16:00 a 17:00 y MMA en Santos Dumont de 9:00 a 10:00.', 'During the December holidays there are kids classes for Bs 150: boxing at Doble Vía 16:00 to 17:00 and MMA at Santos Dumont 9:00 to 10:00.'), [wa(BRANCHES[0]), wa(BRANCHES[1])])
      : reply(t('No hay clases para niños publicadas ahora. Consultalo con la sucursal.', 'No kids classes are published right now. Please ask the branch.'), [askBranch()]);
  }
  if (has(/feriado|holiday/) || (has(/navidad|christmas|ano nuevo|new year|\b(24|25|31)\b/) && has(/horario|hora|abre|abren|abierto|cierra|cierran|hours|open|close/))) {
    return reply(t('En todas las sucursales: 24 y 31 de diciembre de 05:00 a 16:00; 25 de diciembre y 1 de enero de 09:00 a 14:00.', 'All branches: 24 and 31 December 05:00 to 16:00; 25 December and 1 January 09:00 to 14:00.'), [askBranch()]);
  }
  if (has(/promo|oferta|descuento|discount|deal|offer|navide|christmas/)) {
    return reply(promoOn(date)
      ? t(`Promo Navideña hasta el 26 de diciembre: semestral Bs ${PROMO.semestral} (normal 1200) y anual Bs ${PROMO.anual} (normal 2200).`, `Christmas promo through 26 December: 6 months Bs ${PROMO.semestral} (normally 1200) and annual Bs ${PROMO.anual} (normally 2200).`)
      : t('La Promo Navideña terminó el 26 de diciembre y no hay otra publicada. Preguntá en tu sucursal por promos nuevas.', 'The Christmas promo ended on 26 December and no other one is published. Ask your branch about new offers.'), [wa(b || BRANCHES[0], t('Hola NovaFit, quiero saber de las promos.', 'Hi NovaFit, I would like to know about your promos.'))]);
  }
  const cls = CLASSES.find(([re]) => re.test(intent));
  if (has(/hyrox/)) { const sur = BRANCHES[2]; return reply(t('Hyrox está en Premium Sur. El horario no está publicado: consultalo por WhatsApp.', "Hyrox is at Premium Sur. Its timetable isn't published: ask on WhatsApp."), [wa(sur), map(sur)], 'sur'); }
  if (cls) {
    const ids = named ? [named.id] : Object.keys(SCHEDULE);
    const lines = ids.filter((id) => SCHEDULE[id]).map((id) => {
      const times = SCHEDULE[id].filter((c) => cls[1].includes(c.name)).map((c) => c.start);
      return times.length ? `${BRANCHES.find((x) => x.id === id).name}: ${times.join(', ')}` : null;
    }).filter(Boolean);
    const label = lang === 'en' ? CLASS_EN[cls[1][0]] || cls[1][0] : cls[1][0];
    return lines.length
      ? reply(t(`${label}, horarios de inicio:\n${lines.join('\n')}\nLas clases pueden variar por día.`, `${label}, start times:\n${lines.join('\n')}\nClasses can vary by day.`), [wa(named && SCHEDULE[named.id] ? named : BRANCHES[0])])
      : reply(t(`No tengo horario publicado de ${label}${named ? ` en ${named.name}` : ''}. Consultalo por WhatsApp.`, `I have no published ${label} timetable${named ? ` for ${named.name}` : ''}. Please ask on WhatsApp.`), [wa(named || BRANCHES[0])]);
  }
  if (has(/disciplina|discipline|clase|class|que (hay|ofrecen|tienen)|what do you (offer|have)|entrenamiento|workout|maquina|machine|pesas|weights|musculac|cardio/)) {
    return reply(`${DISCIPLINES.map((d) => (lang === 'en' ? d.nameEn : d.name)).join('\n')}\n${t('Además: Aeróbicos en Doble Vía, Hyrox en Premium Sur y snack bar.', 'Also: aerobics at Doble Vía, Hyrox at Premium Sur and a snack bar.')}`, [{ label: t('Ver horarios de clases', 'See class times'), href: '#horarios' }]);
  }
  if (has(/precio|cuanto|cuesta|cuestan|vale|plan|mensual|month|price|cost|how much|fee|membres|membership|inscrip|diario|day pass|semana|week|trimes|semes|anual|annual|year|amigo|friend|pareja|meganova|todas las/)) {
    const one = [...PLANS.solo, ...PLANS.amigos, ...PLANS.mega];
    const pick = has(/diario|por dia|day pass|per day/) ? ['Diario'] : has(/quincen|two weeks|15 dias/) ? ['Quincenal'] : has(/semanal|semana|week/) ? ['Semanal'] : has(/trimes|3 meses|three months|3 months/) ? ['Trimestral'] : has(/semes|6 meses|six months|6 months/) ? ['Semestral'] : has(/anual|annual|year|\bano\b/) ? ['Anual'] : has(/amigo|friend|pareja|couple|grupo|group/) ? ['Mejor Amigo', 'Amigos del Gym'] : has(/todas|all branches|every branch|meganova/) ? ['Meganova'] : has(/mensual|al mes|monthly|a month|per month/) ? ['Mensual'] : null;
    const list = pick ? one.filter((p) => pick.includes(p.name)) : one;
    const lines = list.map((p) => `${lang === 'en' ? p.en : p.name}: Bs ${p.price}${pick ? `. ${lang === 'en' ? p.noteEn : p.note}` : ''}`).join('\n');
    return reply(`${lines}\n${t('Precios publicados por Doble Vía y Santos Dumont; en otras sucursales confirmalo por WhatsApp.', 'Prices published by Doble Vía and Santos Dumont; confirm with other branches on WhatsApp.')}`, [{ label: t('Ver planes', 'See plans'), href: '#planes' }, askBranch()]);
  }
  if (has(/cerca|cercan|near|closest|mi zona|my area/)) {
    return reply(t('Tocá el botón y te digo cuál te queda más cerca.', 'Tap the button and I will find the closest one to you.'), [{ label: t('Buscar la más cercana', 'Find the nearest'), href: '#cerca' }]);
  }
  if (has(/horario|hora|abre|abierto|cierra|cerrado|hours|open|close|time|domingo|sunday|sabado|saturday|feriado|holiday|hoy|today|manana|tomorrow/)) {
    if (b) return reply(`${b.name}: ${status(b, now, lang).label}.\n${hoursText(b, lang).replace(/, /g, '\n')}`, [wa(b), map(b)], b.id);
    return reply(`${t('Ahora mismo:', 'Right now:')}\n${BRANCHES.map((x) => `${x.name}: ${status(x, now, lang).label}`).join('\n')}`, [{ label: t('Ver sucursales', 'See branches'), href: '#sucursales' }]);
  }
  if (has(/instagram|facebook|redes|social|tiktok|correo|email|mail/)) {
    const s = SOCIALS.find((x) => x.id === (b?.id || 'doblevia')) || SOCIALS[0];
    return reply(t(`Correo central: ${EMAIL}. Las redes de cada sede están al pie de la página.`, `Central email: ${EMAIL}. Each branch's accounts are at the bottom of the page.`), [s.ig && { label: 'Instagram', href: s.ig }, s.fb && { label: 'Facebook', href: s.fb }].filter(Boolean));
  }
  if (has(/donde|direccion|ubica|address|where|location|llegar|mapa|map|sucursal|sede|branch|telefono|numero|phone|whatsapp|contact/)) {
    if (b) return reply(`${b.name}: ${lang === 'en' ? b.addressEn : b.address}.\nWhatsApp ${b.phone}`, [wa(b), map(b)], b.id);
    return reply(`${t('Tenemos siete sucursales:', 'We have seven branches:')}\n${BRANCHES.map((x) => `${x.name} (${lang === 'en' ? x.zoneEn : x.zone})`).join('\n')}\n${t('¿De cuál querés saber?', 'Which one would you like to know about?')}`, [{ label: t('Buscar la más cercana', 'Find the nearest'), href: '#cerca' }]);
  }
  if (named) return reply(`${named.name}: ${lang === 'en' ? named.addressEn : named.address}.\n${status(named, now, lang).label}. WhatsApp ${named.phone}`, [wa(named), map(named)], named.id);
  if (has(/^(hola|buen|hey|hi\b|hello|good (morning|afternoon|evening))/)) return reply(t('¡Hola! Preguntame por precios, promos, horarios, clases o sucursales.', 'Hi! Ask me about prices, promos, opening hours, classes or branches.'));
  if (has(/gracias|thank/)) return reply(t('¡De nada! Te esperamos en NovaFit.', "You're welcome! See you at NovaFit."));
  return reply(t('No tengo esa respuesta. Puedo ayudarte con precios, promos, horarios, clases y sucursales, o te paso con una sucursal por WhatsApp.', "I don't have that answer. I can help with prices, promos, hours, classes and branches, or connect you to a branch on WhatsApp."), [askBranch()]);
}
