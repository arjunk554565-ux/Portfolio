import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Connects Lenis smooth scrolling to the GSAP ticker and ScrollTrigger.
 * Respects prefers-reduced-motion by falling back to native instant scrolling.
 */
export function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target: string | number, offset = -84) => {
    const lenis = lenisRef.current;

    if (typeof target === 'number') {
      if (lenis) lenis.scrollTo(target, { duration: 1.2 });
      else window.scrollTo(0, target);
      return;
    }

    const element = document.querySelector<HTMLElement>(target);
    if (!element) return;

    if (lenis) {
      lenis.scrollTo(element, { offset: target === '#home' ? 0 : offset, duration: 1.25 });
      return;
    }

    const top = element.getBoundingClientRect().top + window.scrollY + (target === '#home' ? 0 : offset);
    window.scrollTo({ top, behavior: 'auto' });
  }, []);

  return scrollTo;
}
