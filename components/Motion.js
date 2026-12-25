'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.strip', { clipPath: 'polygon(0 100%,100% 100%,100% 100%,0 100%)', duration: 1.1, ease: 'expo.inOut', stagger: 0.12, clearProps: 'clipPath' });
      gsap.from('.hero h1 .line > span', { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.1, delay: 0.45 });
      gsap.from('.hero-copy p, .hero .actions, .hero-facts', { opacity: 0, y: 24, duration: 0.8, delay: 0.9, stagger: 0.08 });
      gsap.to('.hero-strips', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.band-track', { xPercent: -50, ease: 'none', duration: 30, repeat: -1 });
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%', once: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, overwrite: true }),
      });
    });
    const nav = document.querySelector('.nav');
    const onScroll = () => nav.classList.toggle('solid', window.scrollY > 40);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => { mm.revert(); removeEventListener('scroll', onScroll); };
  }, []);
  return null;
}
