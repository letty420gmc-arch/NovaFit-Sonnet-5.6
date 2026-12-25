'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Lenis smooth scrolling, driven by GSAP's clock so ScrollTrigger stays in step.
export default function Smooth() {
  const lenis = useRef(null);
  const path = usePathname();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const l = new Lenis({ anchors: { offset: -66 } });
    lenis.current = l;
    l.on('scroll', ScrollTrigger.update);
    const raf = (time) => l.raf(time * 1000);
    gsap.ticker.add(raf);
    return () => { gsap.ticker.remove(raf); l.destroy(); lenis.current = null; };
  }, []);
  useEffect(() => {
    lenis.current?.resize();
    if (!location.hash) lenis.current?.scrollTo(0, { immediate: true, force: true });
    const id = setTimeout(() => { lenis.current?.resize(); ScrollTrigger.refresh(); }, 400);
    return () => clearTimeout(id);
  }, [path]);
  return null;
}
