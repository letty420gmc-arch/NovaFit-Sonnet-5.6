'use client';
import { useEffect, useRef } from 'react';

// Plays only while on screen; stays on the poster when the visitor asks for less motion.
export default function Video({ name, label, eager, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    v.muted = true;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && v.offsetWidth) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} muted loop playsInline preload={eager ? 'auto' : 'none'} poster={`/media/${name}.webp`} aria-label={label} {...rest}>
      <source src={`/media/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
