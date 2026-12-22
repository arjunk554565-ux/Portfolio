import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Vision } from './components/Vision';
import { Contact } from './components/Contact';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const scrollTo = useSmoothScroll();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        const delay = Number.parseFloat(element.dataset.revealDelay ?? '0');
        // Hero copy plays on load so calls to action never wait for a scroll trigger.
        const isInHero = element.closest('#home') !== null;
        gsap.fromTo(
          element,
          { y: 36, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.95,
            delay,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: isInHero
              ? undefined
              : {
                  trigger: element,
                  start: 'top 90%',
                  once: true,
                },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
        if (items.length === 0) return;
        gsap.fromTo(
          items,
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });
    });

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[70] opacity-[0.035]" />
      <Navbar scrollTo={scrollTo} />
      <main id="main">
        <Hero scrollTo={scrollTo} />
        <Marquee />
        <About />
        <Education />
        <Skills />
        <Services />
        <Projects />
        <Vision />
        <Contact scrollTo={scrollTo} />
      </main>
    </>
  );
}

export default App;
