// Everything here comes from NovaFit's own public posts and map listings (read 25 Dec 2026).

const H = (wk, sat, sun) => [sun, wk, wk, wk, wk, wk, sat]; // index = Date.getDay()

export const BRANCHES = [
  { id: 'doblevia', name: 'Premium Doble Vía', zone: '3er anillo', address: '3er anillo interno y Doble Vía La Guardia, frente a la plazuela Oruro', zoneEn: '3rd ring road', addressEn: '3rd ring road (inner side) and Doble Vía La Guardia, facing Plazuela Oruro', phone: '77880898', lat: -17.804503, lon: -63.199088, hours: H(['05:00', '23:00'], ['08:00', '16:00'], ['09:00', '14:00']), maps: 'https://maps.app.goo.gl/qmKdtuD7yHkPbszc8', photo: '/media/sede-doblevia.webp', social: 'https://www.instagram.com/novafit.premium/' },
  { id: 'dumont', name: 'Premium Santos Dumont', zone: '6to y 7mo anillo', address: 'Av. Santos Dumont entre 6to y 7mo anillo, frente a YPFB', zoneEn: '6th and 7th ring', addressEn: 'Av. Santos Dumont between the 6th and 7th ring roads, facing YPFB', phone: '75632354', lat: -17.847826, lon: -63.182465, hours: H(['05:00', '23:00'], ['08:00', '16:00'], ['09:00', '14:00']), maps: 'https://maps.app.goo.gl/jVTX2SULvVYPg9Dt6', photo: '/media/sede-dumont.webp', social: 'https://www.instagram.com/novafitpremiumsantosdumont/' },
  { id: 'sur', name: 'Premium Sur', zone: '5to y 6to anillo', address: 'Doble Vía La Guardia entre 5to y 6to anillo, cerca de Ventura Mall Sur', zoneEn: '5th and 6th ring', addressEn: 'Doble Vía La Guardia between the 5th and 6th ring roads, near Ventura Mall Sur', phone: '75510072', lat: -17.819634, lon: -63.217589, hours: H(['05:00', '23:00'], ['08:00', '16:00'], ['09:00', '14:00']), photo: '/media/sede-sur.webp', social: 'https://www.instagram.com/novafitpremiumsur/' },
  { id: 'plan3000', name: 'Plan 3000', zone: 'Av. Paurito', address: 'Av. Paurito, entre la curva y el Hipermaxi', zoneEn: 'Av. Paurito', addressEn: 'Av. Paurito, between the bend and Hipermaxi', phone: '69087657', lat: -17.833333, lon: -63.134722, hours: H(['05:00', '23:00'], ['07:00', '15:00'], null), maps: 'https://maps.app.goo.gl/5LqJ5Lo4mnSM8SpK8', photo: '/media/sede-plan3000.webp', social: 'https://www.instagram.com/novafit.plan3k/' },
  { id: 'moscu', name: 'Moscú', zone: '8vo anillo', address: 'Av. Moscú, calle Rosario, 8vo anillo', zoneEn: '8th ring', addressEn: 'Av. Moscú, Rosario street, 8th ring road', phone: '76750319', lat: -17.850051, lon: -63.218138, hours: H(['05:00', '23:00'], ['09:00', '17:00'], null), photo: '/media/sede-moscu.webp', social: 'https://www.facebook.com/novafitmoscu/' },
  { id: 'express-dumont', name: 'Express Santos Dumont', zone: 'Santos Dumont', address: 'Zona Av. Santos Dumont. Pedí la ubicación por WhatsApp.', zoneEn: 'Santos Dumont', addressEn: 'Av. Santos Dumont area. Ask for the location on WhatsApp.', phone: '78416414', lat: -17.850419, lon: -63.183388, hours: H(['05:00', '23:00'], ['08:00', '17:00'], null) },
  { id: 'express-sanpedro', name: 'Express Alto San Pedro', zone: 'Mercado Alto San Pedro', address: 'Tercer piso del mercado Alto San Pedro', zoneEn: 'Alto San Pedro market', addressEn: 'Third floor of the Alto San Pedro market', phone: '74667415', lat: -17.811216, lon: -63.188977, hours: H(['06:00', '22:00'], ['07:00', '15:00'], null), social: 'https://www.facebook.com/NovafitExpress/' },
];

export const mapsUrl = (b) => b.maps || `https://www.google.com/maps/search/?api=1&query=${b.lat},${b.lon}`;
export const waUrl = (phone, text) => `https://wa.me/591${phone}?text=${encodeURIComponent(text)}`;

// Public accounts of each branch.
export const SOCIALS = [
  { id: 'doblevia', ig: 'https://www.instagram.com/novafit.premium/', fb: 'https://www.facebook.com/novafit.premium.gimnasio' },
  { id: 'dumont', ig: 'https://www.instagram.com/novafitpremiumsantosdumont/' },
  { id: 'sur', ig: 'https://www.instagram.com/novafitpremiumsur/' },
  { id: 'plan3000', ig: 'https://www.instagram.com/novafit.plan3k/', fb: 'https://www.facebook.com/novafitplan3000' },
  { id: 'moscu', fb: 'https://www.facebook.com/novafitmoscu/' },
  { id: 'express-sanpedro', fb: 'https://www.facebook.com/NovafitExpress/' },
];
export const EMAIL = 'novafitcentral@gmail.com';

// Real Google map of one branch. The embed needs no API key.
export const embedUrl = (b, lang) => `https://maps.google.com/maps?q=${b.lat},${b.lon}&z=16&hl=${lang}&output=embed`;

export function distanceKm(a, b) {
  const r = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lon - a.lon) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

// Holiday hours published for all branches.
export const SPECIAL = { '12-24': ['05:00', '16:00'], '12-31': ['05:00', '16:00'], '12-25': ['09:00', '14:00'], '01-01': ['09:00', '14:00'] };

export function boliviaNow(date = new Date()) {
  const d = new Date(date.getTime() - 4 * 3600e3); // Bolivia is UTC-4 all year
  return { day: d.getUTCDay(), min: d.getUTCHours() * 60 + d.getUTCMinutes(), md: d.toISOString().slice(5, 10) };
}
export const toMin = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
export function status(branch, now, lang = 'es') {
  const range = SPECIAL[now.md] || branch.hours[now.day];
  const special = Boolean(SPECIAL[now.md]);
  const t = (es, en) => (lang === 'en' ? en : es);
  if (!range) return { open: false, label: t('Hoy cerrado', 'Closed today'), special };
  const [a, b] = range.map(toMin);
  if (now.min < a) return { open: false, label: t(`Abre a las ${range[0]}`, `Opens at ${range[0]}`), special };
  if (now.min >= b) return { open: false, label: t('Cerrado por hoy', 'Closed for today'), special };
  return { open: true, label: t(`Abierto hasta las ${range[1]}`, `Open until ${range[1]}`), special };
}

export const CLASS_EN = { Funcional: 'Functional', Aeróbicos: 'Aerobics', Calistenia: 'Calisthenics', Bailoterapia: 'Dance fitness', Boxeo: 'Boxing', 'Kickboxing y boxeo': 'Kickboxing and boxing' };

const rows = (s) => s.split(';').map((r) => { const [n, a, b] = r.split(' '); return { name: n.replace(/_/g, ' '), start: a, end: b }; });
export const SCHEDULE = {
  doblevia: rows('Funcional 05:30 06:30;CrossFit 06:30 07:30;Zumba 08:30 09:30;CrossFit 09:00 10:00;Aeróbicos 09:30 10:30;Funcional 10:00 11:00;Zumba 16:00 17:00;Kickboxing_y_boxeo 16:00 17:00;Calistenia 17:00 18:00;Zumba 17:00 18:00;CrossFit 18:00 19:00;Bailoterapia 19:00 20:00;Calistenia 19:00 20:00;Zumba 20:00 21:00;CrossFit 20:00 21:00;CrossFit 21:00 22:00'),
  dumont: rows('Funcional 06:00 07:00;Calistenia 07:00 08:00;Zumba 07:00 08:00;CrossFit 08:15 09:15;MMA 09:00 10:00;Funcional 14:30 15:30;Bailoterapia 16:00 17:00;Funcional 17:00 18:00;Boxeo 17:00 18:00;Zumba 18:00 19:00;Calistenia 18:00 19:00;Funcional 19:00 20:00;Kickboxing 19:00 20:00;CrossFit 20:00 21:00;Zumba 20:00 21:00;CrossFit 21:00 22:00'),
};

export const DISCIPLINES = [
  { id: 'musculacion', slug: 'musculacion', nameEn: 'Weight training', textEn: 'Machines and free weights on the floor, with coaches. Come in whenever you like.', name: 'Musculación', video: 'maquinas', text: 'Aparatos y peso libre en sala, con instructores. Entrás a la hora que quieras.' },
  { id: 'crossfit', slug: 'crossfit', nameEn: 'CrossFit and functional', textEn: 'Sleds, bars and group work on turf. Classes from 05:30.', name: 'CrossFit y funcional', video: 'funcional', text: 'Trineos, barras y trabajo en grupo sobre césped. Clases desde las 05:30.' },
  { id: 'combate', slug: 'boxeo', nameEn: 'Boxing, kickboxing and MMA', textEn: 'Gloves, pads and mats. From your first guard to sparring.', name: 'Boxeo, kickboxing y MMA', video: 'combate', text: 'Guantes, manoplas y colchoneta. De la primera guardia al sparring.' },
  { id: 'baile', slug: 'zumba', nameEn: 'Zumba and dance fitness', textEn: 'Lights, loud music and an hour that flies by.', name: 'Zumba y bailoterapia', video: 'zumba', text: 'Luces, música fuerte y una hora que se pasa volando.' },
  { id: 'cardio', slug: 'cardio', nameEn: 'Cardio and calisthenics', textEn: 'A cardio area to warm up or finish off, and bodyweight calisthenics.', name: 'Cardio y calistenia', video: 'hierro', text: 'Área de cardio para calentar o rematar, y calistenia con tu propio peso.' },
];

export const PLANS = {
  solo: [
    { name: 'Diario', en: 'Day pass', noteEn: '1 entry', price: 50, note: '1 ingreso' },
    { name: 'Semanal', en: 'Weekly', noteEn: 'Monday to Sunday', price: 120, note: 'Lunes a domingo' },
    { name: 'Quincenal', en: 'Two weeks', noteEn: 'Monday to Sunday', price: 180, note: 'Lunes a domingo' },
    { name: 'Mensual', en: 'Monthly', noteEn: 'No long commitment', price: 290, note: 'El más elegido para empezar', star: false },
    { name: 'Trimestral', en: '3 months', noteEn: 'Works out to Bs 250 a month', price: 750, note: 'Equivale a Bs 250 al mes' },
    { name: 'Semestral', en: '6 months', noteEn: 'Works out to Bs 200 a month', price: 1200, note: 'Equivale a Bs 200 al mes' },
    { name: 'Anual', en: 'Annual', noteEn: 'Works out to Bs 183 a month', price: 2200, note: 'Equivale a Bs 183 al mes', star: true },
  ],
  amigos: [
    { name: 'Mejor Amigo', en: 'Best Friend', noteEn: 'Per person, two sign up', price: 265, note: 'Por persona, se inscriben 2' },
    { name: 'Amigos del Gym', en: 'Gym Friends', noteEn: 'Per person, three sign up', price: 230, note: 'Por persona, se inscriben 3', star: true },
  ],
  mega: [{ name: 'Meganova', en: 'Meganova', noteEn: 'Access to every NovaFit branch', price: 350, note: 'Acceso a todas las sucursales NovaFit', star: true }],
};
PLANS.solo[3].note = 'Sin compromiso largo';

// Checked against the branch posts of 20 to 24 December 2026. Doble Vía's extension poster lists only the 6 month plan.
export const PROMO = { ends: '2026-12-27T00:00:00-04:00', semestral: 950, anual: 1650, semestralAt: ['doblevia', 'dumont', 'sur'], anualAt: ['dumont', 'sur'] };
