'use client';
import Motion from '../components/Motion';
import Video from '../components/Video';
import Disciplines from '../components/Disciplines';
import Plans from '../components/Plans';
import Schedule from '../components/Schedule';
import Branches from '../components/Branches';
import Join from '../components/Join';
import Nearest from '../components/Nearest';
import Footer from '../components/Footer';
import Receptionist from '../components/Receptionist';
import CountUp from '../components/CountUp';
import { useLang, LangToggle } from '../components/Lang';

const NAV = [['#disciplinas', 'Disciplinas', 'Training'], ['#planes', 'Planes', 'Pricing'], ['#horarios', 'Horarios', 'Classes'], ['#sucursales', 'Sucursales', 'Branches']];
const BAND = [['Musculación', 'Weights'], ['CrossFit'], ['Boxeo', 'Boxing'], ['Zumba'], ['MMA'], ['Funcional', 'Functional'], ['Calistenia', 'Calisthenics'], ['Kickboxing'], ['Bailoterapia', 'Dance fitness']];

export default function Page() {
  const { t } = useLang();
  return (
    <>
      <Motion />
      <header className="nav">
        <a href="#inicio" className="brand" aria-label={t('NovaFit, inicio', 'NovaFit, home')}>
          <img src="/brand/nf.svg" alt="" className="brand-nf" />
          <img src="/brand/wordmark.svg" alt="NovaFit" className="brand-word" />
        </a>
        <nav aria-label={t('Secciones', 'Sections')}>{NAV.map(([h, es, en]) => <a key={h} href={h}>{t(es, en)}</a>)}</nav>
        <div className="nav-end">
          <LangToggle />
          <a href="#inscribite" className="btn btn-sm">{t('Inscribite', 'Join')}</a>
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="hero-strips" aria-hidden="true">
            <div className="strip"><Video name="maquinas" eager /></div>
            <div className="strip"><Video name="combate" eager /></div>
            <div className="strip"><Video name="zumba" eager /></div>
          </div>
          <div className="hero-copy">
            <h1>
              <span className="line"><span>{t('Aquí ', 'Your ')}</span></span>
              <span className="line"><span>{t('comienza ', 'change ')}</span></span>
              <span className="line"><span className="big">{t('el cambio', 'starts here')}</span></span>
            </h1>
            <p>{t('La cadena de gimnasios más grande de la zona sur de Santa Cruz. Siete sucursales para entrenar donde te quede mejor.', "The biggest gym chain in Santa Cruz's south side. Seven branches, so you can train wherever suits you.")}</p>
            <div className="actions">
              <a href="#planes" className="btn">{t('Ver precios', 'See prices')}</a>
              <a href="#sucursales" className="btn btn-ghost">{t('Buscar mi sucursal', 'Find my branch')}</a>
            </div>
          </div>
          <dl className="hero-facts">
            <div><dt>{t('Sucursales', 'Branches')}</dt><dd><CountUp to={7} /></dd></div>
            <div><dt>{t('Abrimos desde', 'Open from')}</dt><dd>05:00</dd></div>
            <div><dt>{t('Pase diario', 'Day pass')}</dt><dd>Bs <CountUp to={50} /></dd></div>
          </dl>
        </section>

        <div className="band" aria-hidden="true">
          <div className="band-track">{[0, 1].map((k) => BAND.map(([es, en]) => <span key={es + k}>{t(es, en || es)}<img src="/brand/nf.svg" alt="" /></span>))}</div>
        </div>

        <Disciplines />
        <Plans />
        <Schedule />
        <Branches />

        <section className="family" id="familia">
          <div className="family-copy" data-reveal>
            <h2>{t('La familia', 'The family')} <em>NovaFit</em></h2>
            <p>{t('Acá el profe se disfraza de Grinch para darte calistenia, la zumba junta juguetes en Navidad y todas las sucursales cierran el año en la misma mesa.', 'Here the coach dresses up as the Grinch to run calisthenics, Zumba collects toys at Christmas and every branch ends the year at the same table.')}</p>
          </div>
          <div className="mosaic">
            <figure className="m-a" data-reveal><img src="/media/cena.webp" alt={t('Cena navideña con las mesas largas de todas las sucursales', 'Christmas dinner with long tables for all the branches')} loading="lazy" /><figcaption>{t('Cena de fin de año', 'Year-end dinner')}</figcaption></figure>
            <figure className="m-b" data-reveal><img src="/media/equipo.webp" alt={t('Cinco integrantes del equipo posando en la sede Santos Dumont', 'Five team members posing at the Santos Dumont branch')} loading="lazy" /><figcaption>Santos Dumont</figcaption></figure>
            <figure className="m-c" data-reveal><Video name="baile" label={t('Baile durante la cena navideña', 'Dancing at the Christmas dinner')} /><figcaption>{t('Se baila también', 'We dance too')}</figcaption></figure>
            <figure className="m-d" data-reveal><img src="/media/guante.webp" alt={t('Alumna lanzando un golpe con guante rosado', 'Member throwing a punch in a pink glove')} loading="lazy" /><figcaption>{t('Boxeo', 'Boxing')}</figcaption></figure>
            <figure className="m-e" data-reveal><img src="/media/sede-plan3000.webp" alt={t('Alumna junto a las mancuernas en la sala de musculación', 'Member beside the dumbbells on the weights floor')} loading="lazy" /><figcaption>{t('Musculación', 'Weights')}</figcaption></figure>
          </div>
        </section>

        <Join />
        <Nearest />
      </main>

      <Footer />
      <Receptionist />
    </>
  );
}
