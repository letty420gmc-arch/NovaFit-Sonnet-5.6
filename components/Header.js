'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLang, LangToggle } from './Lang';

const NAV = [['/disciplinas', 'Disciplinas', 'Training'], ['/planes', 'Planes', 'Pricing'], ['/horarios', 'Horarios', 'Classes'], ['/sucursales', 'Sucursales', 'Branches'], ['/mockups', 'Mockups', 'Mockups']];

export default function Header() {
  const { t } = useLang();
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  const links = NAV.map(([h, es, en]) => <Link key={h} href={h} aria-current={path.startsWith(h) ? 'page' : undefined}>{t(es, en)}</Link>);
  return (
    <header className={`nav ${solid || menu ? 'solid' : ''}`} onKeyDown={(e) => e.key === 'Escape' && setMenu(false)}>
      <Link href="/" className="brand" aria-label={t('NovaFit, inicio', 'NovaFit, home')}>
        <img src="/brand/nf.svg" alt="" className="brand-nf" />
        <img src="/brand/wordmark.svg" alt="NovaFit" className="brand-word" />
      </Link>
      <nav aria-label={t('Secciones', 'Sections')}>{links}</nav>
      <div className="nav-end">
        <LangToggle />
        <Link href="/reservar" className="btn btn-sm">{t('Reservar', 'Book')}</Link>
        <button type="button" className="burger" aria-expanded={menu} aria-label={t('Menú', 'Menu')} onClick={() => setMenu(!menu)}><i /><i /><i /></button>
      </div>
      {menu && <div className="menu">{links}<Link href="/reservar">{t('Reservar', 'Book')}</Link></div>}
    </header>
  );
}
