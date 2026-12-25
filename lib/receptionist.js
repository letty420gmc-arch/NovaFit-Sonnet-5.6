// What the receptionist knows and how it answers. Everything comes from lib/data.js, so there is one source of truth.
import { BRANCHES, PLANS, PROMO, SCHEDULE, DISCIPLINES, SOCIALS, EMAIL, CLASS_EN, boliviaNow, toMin, status, mapsUrl, waUrl } from './data';

const DAYS = [['lunes a viernes', 'Monday to Friday', 1], ['sábado', 'Saturday', 6], ['domingo', 'Sunday', 0]];
const hoursText = (b, lang) => DAYS.map(([es, en, d]) => `${lang === 'en' ? en : es} ${b.hours[d] ? b.hours[d].join('-') : lang === 'en' ? 'closed' : 'cerrado'}`).join(', ');
const promoOn = (date) => date.getTime() < Date.parse(PROMO.ends);
const kidsOn = (date) => date.getTime() < Date.parse('2027-01-01T00:00:00-04:00');

export const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const ALIASES = [
  ['express-sanpedro', /san ?pedro/], ['express-dumont', /express/], ['doblevia', /doble ?via|3er anillo|third ring|3rd ring/],
  ['dumont', /dumont/], ['sur', /\b(premium sur|sucursal sur|sede sur|zona sur premium|ventura|sur branch|premium south|south branch)\b|^sur\b/],
  ['plan3000', /plan ?3000|plan tres mil|paurito/], ['moscu', /mosc(u|ow)|8vo anillo|eighth ring|8th ring/],
];
// Start-time window the visitor asked for, in minutes.
function timeWindow(q) {
  const m = q.match(/(despues de(?: las)?|a partir de(?: las)?|after|antes de(?: las)?|before) (\d{1,2})(?::(\d\d))? ?(a\.?m|p\.?m)?/);
  if (m) {
    let h = Number(m[2]);
    const after = /despues|partir|after/.test(m[1]);
    if (/p/.test(m[4] || '') ? h < 12 : !m[4] && h < 8) h += 12;
    const at = h * 60 + Number(m[3] || 0);
    return after ? [at, 1440] : [0, at - 1];
  }
  if (/noche|evening|night|salgo del trabajo|after work/.test(q)) return [18 * 60, 1440];
  if (/tarde|afternoon/.test(q)) return [12 * 60, 18 * 60 - 1];
  if (/(en|por) la manana|temprano|morning|early/.test(q)) return [0, 12 * 60 - 1];
  return null;
}

const findBranch = (q) => BRANCHES.find((b) => b.id === ALIASES.find(([, re]) => re.test(q))?.[0]);
const CLASSES = [
  [/zumba/, ['Zumba']], [/cross ?fit/, ['CrossFit']], [/funcional|functional/, ['Funcional']], [/calist|calisth/, ['Calistenia']],
  [/kick/, ['Kickboxing', 'Kickboxing y boxeo']], [/box/, ['Boxeo', 'Kickboxing y boxeo']], [/\bmma\b|artes marciales|martial/, ['MMA']],
  [/aerob/, ['Aeróbicos']], [/bailo|bail[ae]|danc/, ['Zumba', 'Bailoterapia']],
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

  if (has(/quien sos|quien eres|tu nombre|who are you|your name/)) return reply(t('Soy Nova AI, la asistente virtual de NovaFit. Respondo con la información publicada del gimnasio.', "I'm Nova AI, NovaFit's virtual assistant. I answer with the gym's published information."));
  if (has(/reserv|agendar|book|clase de prueba|trial/)) return reply(t('Armá tu reserva en un minuto: elegís disciplina, sucursal y hora, y te abrimos WhatsApp. La sucursal la confirma.', 'Set up your booking in a minute: pick discipline, branch and time, and we open WhatsApp. The branch confirms it.'), [{ label: t('Reservar', 'Book'), href: '/reservar' }]);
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
      ? t(`Promo Navideña hasta el 26 de diciembre: semestral Bs ${PROMO.semestral} (normal 1200) en Doble Vía, Santos Dumont y Sur; anual Bs ${PROMO.anual} (normal 2200) en Santos Dumont y Sur.`, `Christmas promo through 26 December: 6 months Bs ${PROMO.semestral} (normally 1200) at Doble Vía, Santos Dumont and Sur; annual Bs ${PROMO.anual} (normally 2200) at Santos Dumont and Sur.`)
      : t('La Promo Navideña terminó el 26 de diciembre y no hay otra publicada. Preguntá en tu sucursal por promos nuevas.', 'The Christmas promo ended on 26 December and no other one is published. Ask your branch about new offers.'), [wa(b || BRANCHES[0], t('Hola NovaFit, quiero saber de las promos.', 'Hi NovaFit, I would like to know about your promos.'))]);
  }
  const cls = CLASSES.find(([re]) => re.test(intent));
  if (has(/hyrox/)) { const sur = BRANCHES[2]; return reply(t('Hyrox está en Premium Sur. El horario no está publicado: consultalo por WhatsApp.', "Hyrox is at Premium Sur. Its timetable isn't published: ask on WhatsApp."), [wa(sur), map(sur)], 'sur'); }
  const wanted = [...new Set(CLASSES.filter(([re]) => re.test(intent)).flatMap(([, names]) => names))];
  const when = timeWindow(intent);
  const clsName = (n) => (lang === 'en' ? CLASS_EN[n] || n : n);
  const askPrice = has(/precio|cuanto (cuesta|sale|vale|es)|cuesta|price|cost|how much/);
  if (cls || (when && has(/clase|class|entren|train|disciplina|hacer|pick|recomi|recommend/))) {
    const ids = named && SCHEDULE[named.id] ? [named.id] : named ? [] : Object.keys(SCHEDULE);
    const linesFor = (range) => ids.map((id) => {
      const list = SCHEDULE[id].filter((c) => (!wanted.length || wanted.includes(c.name)) && (!range || (toMin(c.start) >= range[0] && toMin(c.start) <= range[1])));
      return list.length ? `${BRANCHES.find((x) => x.id === id).name}: ${list.map((c) => `${clsName(c.name)} ${c.start}`).join(', ')}` : null;
    }).filter(Boolean);
    let lines = linesFor(when);
    // Nothing in the hours asked for: show when the class does run.
    const other = !lines.length && when && wanted.length;
    if (other) lines = linesFor(null);
    const intro = other ? t('No hay a esa hora. Sí hay en estos horarios:', 'None at that time. It runs at these times:') : t('Clases y hora de inicio:', 'Classes and start times:');
    const monthly = askPrice ? `\n${t(`El plan mensual cuesta Bs ${PLANS.solo[3].price} e incluye una disciplina a elección.`, `The monthly plan is Bs ${PLANS.solo[3].price} and includes one discipline of your choice.`)}` : '';
    const target = named && SCHEDULE[named.id] ? named : BRANCHES[0];
    return lines.length
      ? reply(`${intro}\n${lines.join('\n')}\n${t('Pueden variar según el día.', 'They can vary by day.')}${monthly}`, [wa(target), { label: t('Ver horarios', 'See timetable'), href: '/horarios' }], named?.id)
      : reply(`${t('No encuentro una clase publicada con eso', "I can't find a published class matching that")}${named ? ` (${named.name})` : ''}. ${t('Consultalo por WhatsApp.', 'Please ask on WhatsApp.')}${monthly}`, [wa(named || BRANCHES[0])]);
  }
  const day = has(/domingo|sunday/) ? 0 : has(/sabado|saturday/) ? 6 : null;
  if (day !== null && !(named && named.hours[day])) {
    const open = BRANCHES.filter((x) => x.hours[day]).map((x) => `${x.name}: ${x.hours[day].join('-')}`).join('\n');
    const dayName = day === 0 ? t('domingo', 'Sunday') : t('sábado', 'Saturday');
    const closed = named ? `${t(`${named.name} no abre el ${dayName}.`, `${named.name} is closed on ${dayName}.`)}\n` : '';
    return reply(`${closed}${t(`Abren el ${dayName}:`, `Open on ${dayName}:`)}\n${open}`, [wa(BRANCHES[0]), { label: t('Buscar la más cercana', 'Find the nearest'), href: '/sucursales#cerca' }], named?.id);
  }
  if (has(/disciplina|discipline|clase|class|que (hay|ofrecen|tienen)|what do you (offer|have)|entrenamiento|workout|maquina|machine|pesas|weights|musculac|cardio/)) {
    return reply(`${DISCIPLINES.map((d) => (lang === 'en' ? d.nameEn : d.name)).join('\n')}\n${t('Además: Aeróbicos en Doble Vía, Hyrox en Premium Sur y snack bar.', 'Also: aerobics at Doble Vía, Hyrox at Premium Sur and a snack bar.')}`, [{ label: t('Ver horarios de clases', 'See class times'), href: '/horarios' }]);
  }
  if (has(/precio|cuanto|cuesta|cuestan|vale|plan|mensual|month|price|cost|how much|fee|membres|membership|inscrip|diario|day pass|semana|week|trimes|semes|anual|annual|year|amigo|friend|pareja|meganova|todas las/)) {
    const one = [...PLANS.solo, ...PLANS.amigos, ...PLANS.mega];
    const pick = has(/diario|por dia|day pass|per day/) ? ['Diario'] : has(/quincen|two weeks|15 dias/) ? ['Quincenal'] : has(/semanal|semana|week/) ? ['Semanal'] : has(/trimes|3 meses|three months|3 months/) ? ['Trimestral'] : has(/semes|6 meses|six months|6 months/) ? ['Semestral'] : has(/anual|annual|year|\bano\b/) ? ['Anual'] : has(/amigo|friend|pareja|couple|grupo|group/) ? ['Mejor Amigo', 'Amigos del Gym'] : has(/todas|all branches|every branch|meganova/) ? ['Meganova'] : has(/mensual|al mes|monthly|a month|per month/) ? ['Mensual'] : null;
    const list = pick ? one.filter((p) => pick.includes(p.name)) : one;
    const lines = list.map((p) => `${lang === 'en' ? p.en : p.name}: Bs ${p.price}${pick ? `. ${lang === 'en' ? p.noteEn : p.note}` : ''}`).join('\n');
    return reply(`${lines}\n${t('Precios publicados por Doble Vía y Santos Dumont; en otras sucursales confirmalo por WhatsApp.', 'Prices published by Doble Vía and Santos Dumont; confirm with other branches on WhatsApp.')}`, [{ label: t('Ver planes', 'See plans'), href: '/planes' }, askBranch()]);
  }
  if (has(/cerca|cercan|near|closest|mi zona|my area/)) {
    return reply(t('Tocá el botón y te digo cuál te queda más cerca.', 'Tap the button and I will find the closest one to you.'), [{ label: t('Buscar la más cercana', 'Find the nearest'), href: '/sucursales#cerca' }]);
  }
  if (has(/horario|hora|abre|abierto|cierra|cerrado|hours|open|close|time|domingo|sunday|sabado|saturday|feriado|holiday|hoy|today|manana|tomorrow/)) {
    if (b) return reply(`${b.name}: ${status(b, now, lang).label}.\n${hoursText(b, lang).replace(/, /g, '\n')}`, [wa(b), map(b)], b.id);
    return reply(`${t('Ahora mismo:', 'Right now:')}\n${BRANCHES.map((x) => `${x.name}: ${status(x, now, lang).label}`).join('\n')}`, [{ label: t('Ver sucursales', 'See branches'), href: '/sucursales' }]);
  }
  if (has(/instagram|facebook|redes|social|tiktok|correo|email|mail/)) {
    const s = SOCIALS.find((x) => x.id === (b?.id || 'doblevia')) || SOCIALS[0];
    return reply(t(`Correo central: ${EMAIL}. Las redes de cada sede están al pie de la página.`, `Central email: ${EMAIL}. Each branch's accounts are at the bottom of the page.`), [s.ig && { label: 'Instagram', href: s.ig }, s.fb && { label: 'Facebook', href: s.fb }].filter(Boolean));
  }
  if (has(/donde|direccion|ubica|address|where|location|llegar|mapa|map|sucursal|sede|branch|telefono|numero|phone|whatsapp|contact/)) {
    if (b) return reply(`${b.name}: ${lang === 'en' ? b.addressEn : b.address}.\nWhatsApp ${b.phone}`, [wa(b), map(b)], b.id);
    return reply(`${t('Tenemos siete sucursales:', 'We have seven branches:')}\n${BRANCHES.map((x) => `${x.name} (${lang === 'en' ? x.zoneEn : x.zone})`).join('\n')}\n${t('¿De cuál querés saber?', 'Which one would you like to know about?')}`, [{ label: t('Buscar la más cercana', 'Find the nearest'), href: '/sucursales#cerca' }]);
  }
  if (named) return reply(`${named.name}: ${lang === 'en' ? named.addressEn : named.address}.\n${status(named, now, lang).label}. WhatsApp ${named.phone}`, [wa(named), map(named)], named.id);
  if (has(/^(hola|buen|hey|hi\b|hello|good (morning|afternoon|evening))/)) return reply(t('¡Hola! Preguntame por precios, promos, horarios, clases o sucursales.', 'Hi! Ask me about prices, promos, opening hours, classes or branches.'));
  if (has(/gracias|thank/)) return reply(t('¡De nada! Te esperamos en NovaFit.', "You're welcome! See you at NovaFit."));
  return reply(t('No tengo esa respuesta. Puedo ayudarte con precios, promos, horarios, clases y sucursales, o te paso con una sucursal por WhatsApp.', "I don't have that answer. I can help with prices, promos, hours, classes and branches, or connect you to a branch on WhatsApp."), [askBranch()]);
}
