'use client';
import { useEffect, useRef } from 'react';

// The server renders the final number; it only counts up once on screen, and not when motion is reduced.
export default function CountUp({ to }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    el.textContent = to;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / 900);
        el.textContent = Math.round(to * (1 - (1 - p) ** 4));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      el.textContent = 0;
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = to; };
  }, [to]);
  return <span ref={ref} aria-label={String(to)}>{to}</span>;
}
