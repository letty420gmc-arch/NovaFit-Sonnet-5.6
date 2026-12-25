// One page per discipline. Class names match the published timetables in data.js.
// `also` marks branches that advertise the discipline without a published class time.
import { BRANCHES, SCHEDULE } from './data';

const FLOOR = ['doblevia', 'dumont', 'sur']; // their posters list machines and cardio
const d = (slug, name, nameEn, media, gear, o) => ({ slug, name, nameEn, media, gear, classes: [], also: [], ...o });

export const ALL = [
  d('musculacion', 'Musculación', 'Weight training', { video: 'maquinas' }, 'barbell', {
    also: FLOOR,
    lead: ['Aparatos y peso libre en sala, a tu hora.', 'Machines and free weights, on your own schedule.'],
    session: [['Entrada en calor de 5 a 10 minutos.', 'A 5 to 10 minute warm-up.'], ['Un ejercicio grande: sentadilla, press o peso muerto.', 'One big lift: squat, press or deadlift.'], ['Accesorios en máquinas y mancuernas.', 'Accessory work on machines and dumbbells.']],
    for: ['Para ganar fuerza y músculo, desde cero o con años encima.', 'For building strength and muscle, from zero or with years behind you.'] }),
  d('crossfit', 'CrossFit', 'CrossFit', { video: 'funcional' }, 'kettlebell', {
    classes: ['CrossFit'],
    lead: ['Fuerza y resistencia en grupo, con reloj.', 'Strength and conditioning in a group, against the clock.'],
    session: [['Movilidad y técnica del día.', 'Mobility and the technique of the day.'], ['Bloque de fuerza con barra.', 'A barbell strength block.'], ['Circuito por tiempo o por rondas.', 'A circuit for time or for rounds.']],
    for: ['Para quien rinde más con un grupo y un reloj enfrente.', 'For people who work harder with a group and a clock.'] }),
  d('funcional', 'Funcional', 'Functional training', { video: 'funcional' }, 'kettlebell', {
    classes: ['Funcional'],
    lead: ['Movimientos de la vida real sobre césped.', 'Real-life movement on turf.'],
    session: [['Activación y movilidad.', 'Activation and mobility.'], ['Estaciones: empujar, tirar, cargar y saltar.', 'Stations: push, pull, carry and jump.'], ['Cierre corto de abdomen.', 'A short core finisher.']],
    for: ['Para ponerte en forma sin vivir en las máquinas.', 'For getting fit without living on the machines.'] }),
  d('calistenia', 'Calistenia', 'Calisthenics', { image: 'calistenia' }, 'rings', {
    classes: ['Calistenia'],
    lead: ['Tu peso, una barra y paciencia.', 'Your bodyweight, a bar and patience.'],
    session: [['Muñecas, hombros y core en calor.', 'Warm wrists, shoulders and core.'], ['Progresiones de dominadas, fondos y apoyos.', 'Pull-up, dip and support progressions.'], ['Retos en grupo para terminar.', 'Group challenges to finish.']],
    for: ['Para dominar tu cuerpo, aunque hoy no salga ni una dominada.', "For mastering your own body, even if you can't do one pull-up yet."] }),
  d('boxeo', 'Boxeo', 'Boxing', { video: 'combate' }, 'bag', {
    classes: ['Boxeo', 'Kickboxing y boxeo'], card: '/media/guante.webp',
    lead: ['Guardia, pies y manos.', 'Guard, footwork and hands.'],
    session: [['Soga y sombra.', 'Skipping and shadow boxing.'], ['Técnica con manoplas y bolsa.', 'Technique on pads and bag.'], ['Acondicionamiento por rounds.', 'Conditioning in rounds.']],
    for: ['Para descargar el día y aprender a pegar bien.', 'For burning off the day and learning to punch properly.'] }),
  d('kickboxing', 'Kickboxing', 'Kickboxing', { video: 'combate' }, 'bag', {
    classes: ['Kickboxing', 'Kickboxing y boxeo'],
    lead: ['Puños y patadas, por rounds.', 'Punches and kicks, in rounds.'],
    session: [['Calor y movilidad de cadera.', 'Warm-up and hip mobility.'], ['Combinaciones de manos y piernas.', 'Hand and leg combinations.'], ['Rounds en manoplas y bolsa.', 'Rounds on pads and bag.']],
    for: ['Para trabajar todo el cuerpo y ganar coordinación.', 'For a full-body workout and better coordination.'] }),
  d('mma', 'MMA', 'MMA', { video: 'combate' }, 'bag', {
    classes: ['MMA'],
    lead: ['Golpe de pie y trabajo en el suelo.', 'Striking on your feet and work on the ground.'],
    session: [['Calor, caídas y desplazamientos.', 'Warm-up, falls and movement.'], ['Técnica de golpeo, derribos y control.', 'Striking, takedown and control technique.'], ['Ejercicios con compañero.', 'Partner drills.']],
    for: ['Para aprender artes marciales mixtas con instructor.', 'For learning mixed martial arts with a coach.'] }),
  d('zumba', 'Zumba', 'Zumba', { video: 'zumba' }, 'dumbbell', {
    classes: ['Zumba'], also: ['sur'],
    lead: ['Una hora de baile que se pasa volando.', 'An hour of dancing that flies by.'],
    session: [['Canciones suaves para entrar en calor.', 'Easy songs to warm up.'], ['Coreografías de ritmo alto y bajo.', 'Routines alternating high and low intensity.'], ['Bajada de pulso y estiramiento.', 'Cool-down and stretching.']],
    for: ['Para hacer cardio sin mirar el reloj. No hace falta saber bailar.', "For cardio without watching the clock. You don't need to know how to dance."] }),
  d('bailoterapia', 'Bailoterapia', 'Dance fitness', { video: 'baile' }, 'dumbbell', {
    classes: ['Bailoterapia'],
    lead: ['Bailar para soltar el estrés.', 'Dance the stress away.'],
    session: [['Calor con ritmos suaves.', 'Gentle rhythms to warm up.'], ['Pasos fáciles de seguir, sin parar.', 'Easy-to-follow steps, non-stop.'], ['Estiramiento final.', 'Final stretch.']],
    for: ['Para todas las edades y niveles.', 'For all ages and levels.'] }),
  d('aerobicos', 'Aeróbicos', 'Aerobics', { video: 'baile' }, 'dumbbell', {
    classes: ['Aeróbicos'],
    lead: ['Ritmo constante, pulso arriba.', 'Steady rhythm, heart rate up.'],
    session: [['Entrada en calor con marcha.', 'Marching warm-up.'], ['Bloques de pasos con música.', 'Blocks of steps to music.'], ['Abdomen y estiramiento.', 'Core and stretching.']],
    for: ['Para mejorar el aire a tu ritmo.', 'For building stamina at your own pace.'] }),
  d('hyrox', 'Hyrox', 'Hyrox', { image: 'sede-moscu' }, 'kettlebell', {
    also: ['sur'],
    lead: ['Carrera y estaciones de fuerza, como en la competencia.', 'Running and strength stations, as in the race.'],
    session: [['Tramos de carrera o remo.', 'Running or rowing intervals.'], ['Estaciones: trineo, cargas, zancadas y lanzamientos.', 'Stations: sled, carries, lunges and throws.'], ['Simulación por partes.', 'Race practice in sections.']],
    for: ['Para quien busca un objetivo con cronómetro.', 'For people who want a goal with a stopwatch.'] }),
  d('cardio', 'Cardio', 'Cardio', { image: 'pink' }, 'plate', {
    also: FLOOR,
    lead: ['Para calentar, rematar o sumar aire.', 'To warm up, finish off or build stamina.'],
    session: [['Elegís máquina y empezás suave.', 'Pick a machine and start easy.'], ['Intervalos o ritmo parejo.', 'Intervals or a steady pace.'], ['Vuelta a la calma.', 'Cool down.']],
    for: ['Para cualquier objetivo: es el complemento de todos los planes.', 'For any goal: it comes with every plan.'] }),
];

export const bySlug = (slug) => ALL.find((x) => x.slug === slug);
export const poster = (x) => x.card || `/media/${x.media.video || x.media.image}.webp`;
export const classesAt = (x, id) => (SCHEDULE[id] || []).filter((c) => x.classes.includes(c.name));
export const branchesOf = (x) => BRANCHES.filter((b) => classesAt(x, b.id).length || x.also.includes(b.id));
