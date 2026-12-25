import Motion from '../components/Motion';
import Video from '../components/Video';
import Disciplines from '../components/Disciplines';
import Plans from '../components/Plans';
import Schedule from '../components/Schedule';
import Branches from '../components/Branches';
import Join from '../components/Join';
import { BRANCHES } from '../lib/data';

const NAV = [['#disciplinas', 'Disciplinas'], ['#planes', 'Planes'], ['#horarios', 'Horarios'], ['#sucursales', 'Sucursales']];
const BAND = ['Musculación', 'CrossFit', 'Boxeo', 'Zumba', 'MMA', 'Funcional', 'Calistenia', 'Kickboxing', 'Bailoterapia'];

export default function Page() {
  return (
    <>
      <Motion />
      <header className="nav">
        <a href="#inicio" className="brand" aria-label="NovaFit, inicio">
          <img src="/brand/nf.svg" alt="" className="brand-nf" />
          <img src="/brand/wordmark.svg" alt="NovaFit" className="brand-word" />
        </a>
        <nav aria-label="Secciones">{NAV.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
        <a href="#inscribite" className="btn btn-sm">Inscribite</a>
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
              <span className="line"><span>Aquí </span></span>
              <span className="line"><span>comienza </span></span>
              <span className="line"><span className="big">el cambio</span></span>
            </h1>
            <p>La cadena de gimnasios más grande de la zona sur de Santa Cruz. Siete sucursales para entrenar donde te quede mejor.</p>
            <div className="actions">
              <a href="#planes" className="btn">Ver precios</a>
              <a href="#sucursales" className="btn btn-ghost">Buscar mi sucursal</a>
            </div>
          </div>
          <dl className="hero-facts">
            <div><dt>Sucursales</dt><dd>7</dd></div>
            <div><dt>Abrimos desde</dt><dd>05:00</dd></div>
            <div><dt>Pase diario</dt><dd>Bs 50</dd></div>
          </dl>
        </section>

        <div className="band" aria-hidden="true">
          <div className="band-track">{[0, 1].map((k) => BAND.map((w) => <span key={w + k}>{w}<img src="/brand/nf.svg" alt="" /></span>))}</div>
        </div>

        <Disciplines />
        <Plans />
        <Schedule />
        <Branches />

        <section className="family" id="familia">
          <div className="family-copy" data-reveal>
            <h2>La familia <em>NovaFit</em></h2>
            <p>Acá el profe se disfraza de Grinch para darte calistenia, la zumba junta juguetes en Navidad y todas las sucursales cierran el año en la misma mesa.</p>
          </div>
          <div className="mosaic">
            <figure className="m-a" data-reveal><img src="/media/cena.webp" alt="Cena navideña con las mesas largas de todas las sucursales" loading="lazy" /><figcaption>Cena de fin de año</figcaption></figure>
            <figure className="m-b" data-reveal><img src="/media/equipo.webp" alt="Cinco integrantes del equipo posando en la sede Santos Dumont" loading="lazy" /><figcaption>Santos Dumont</figcaption></figure>
            <figure className="m-c" data-reveal><Video name="baile" label="Baile durante la cena navideña" /><figcaption>Se baila también</figcaption></figure>
            <figure className="m-d" data-reveal><img src="/media/guante.webp" alt="Alumna lanzando un golpe con guante rosado" loading="lazy" /><figcaption>Boxeo</figcaption></figure>
            <figure className="m-e" data-reveal><img src="/media/sede-plan3000.webp" alt="Alumna junto a las mancuernas en la sala de musculación" loading="lazy" /><figcaption>Musculación</figcaption></figure>
          </div>
        </section>

        <Join />
      </main>

      <footer className="foot">
        <img src="/brand/wordmark.svg" alt="NovaFit" className="foot-word" />
        <ul>
          {BRANCHES.map((b) => (
            <li key={b.id}><strong>{b.name}</strong><span>{b.zone}</span><a href={`https://wa.me/591${b.phone}`}>WhatsApp {b.phone}</a></li>
          ))}
        </ul>
        <p>Santa Cruz de la Sierra, Bolivia. Precios y horarios sujetos a cambios; confirmalos con tu sucursal.</p>
      </footer>
    </>
  );
}
