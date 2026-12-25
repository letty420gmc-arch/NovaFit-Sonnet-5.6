'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from './Lang';

export default function Motion() {
  const { lang } = useLang();
  // Translated copy changes heights, so scroll positions have to be measured again.
  useEffect(() => { const id = setTimeout(() => ScrollTrigger.refresh(), 100); return () => clearTimeout(id); }, [lang]);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (document.querySelector('.hero')) {
      gsap.from('.strip', { yPercent: 101, duration: 1.2, ease: 'expo.out', stagger: 0.12, clearProps: 'transform' });
      gsap.from('.hero h1 .line > span', { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.1, delay: 0.45 });
      gsap.from('.hero-copy p, .hero .actions, .hero-facts', { opacity: 0, y: 24, duration: 0.8, delay: 0.9, stagger: 0.08 });
      gsap.to('.hero-strips', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      }
      // The band speeds up with the scroll and settles back.
      const band = document.querySelector('.band-track') && gsap.to('.band-track', { xPercent: -50, ease: 'none', duration: 30, repeat: -1 });
      if (band) ScrollTrigger.create({
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 7);
          gsap.killTweensOf(band);
          gsap.to(band, { timeScale: boost, duration: 0.2, onComplete: () => gsap.to(band, { timeScale: 1, duration: 1.2 }) });
        },
      });
      // Headlines cut in from the left.
      gsap.utils.toArray('section:not(.hero) h2:not([data-reveal])').forEach((h) => {
        gsap.fromTo(h, { clipPath: 'inset(-10% 100% -10% -5%)', x: -60, skewX: -10 }, { clipPath: 'inset(-10% -5% -10% -5%)', x: 0, skewX: 0, duration: 1, ease: 'expo.out', clearProps: 'all', scrollTrigger: { trigger: h, start: 'top 90%', once: true } });
      });
      // Photos drift inside their frames.
      gsap.utils.toArray('.mosaic img, .mosaic video, .join-photo').forEach((el) => {
        gsap.fromTo(el, { scale: 1.18, yPercent: -5 }, { scale: 1.04, yPercent: 2, ease: 'none', scrollTrigger: { trigger: el.closest('figure, section'), start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      if (document.querySelector('.foot-word')) gsap.fromTo('.foot-word', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.foot', start: 'top 85%', once: true } });
      // Big media on inner pages moves slower than the page.
      gsap.utils.toArray('[data-parallax]').forEach((el) => gsap.to(el, { yPercent: 16, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top top', end: 'bottom top', scrub: true } }));
      gsap.utils.toArray('.page-hero h1 > span').forEach((el, i) => gsap.from(el, { yPercent: 110, duration: 1, ease: 'expo.out', delay: 0.35 + i * 0.1 }));
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%', once: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, overwrite: true }),
      });
    });
    return () => mm.revert();
  }, []);
  return null;
}
