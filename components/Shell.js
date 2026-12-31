'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Header from './Header';
import Smooth from './Smooth';
import Motion from './Motion';
import Booking from './Booking';
import Footer from './Footer';
import Receptionist from './Receptionist';

export default function Shell({ children }) {
  const path = usePathname();
  const first = useRef(path);
  const [moved, setMoved] = useState(false);
  useEffect(() => { if (path !== first.current) setMoved(true); }, [path]);
  return (
    <>
      <Smooth />
      <Header />
      {moved && <div key={`curtain ${path}`} className="curtain" aria-hidden="true"><img src="/brand/nf.svg" alt="" /></div>}
      <main key={path}>
        {children}
        {path !== '/reservar' && path !== '/mockups' && <Booking />}
      </main>
      <Footer />
      <Motion key={`motion ${path}`} />
      <Receptionist />
    </>
  );
}
