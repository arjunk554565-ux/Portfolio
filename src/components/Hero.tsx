import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, MapPin } from 'lucide-react';
import { STATS, WHATSAPP_URL } from '../data/content';
import { ParticleField } from './ParticleField';
import { PhotoFrame } from './PhotoFrame';
import { WhatsappIcon } from './BrandIcons';

gsap.registerPlugin(ScrollTrigger);

type ScrollTo = (target: string | number, offset?: number) => void;

function StatCounter({
  value,
  suffix,
  label,
  index,
}: {
  value: number;
  suffix: string;
  label: string;
  index: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? value : 0,
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    const counter = { value: 0 };
    let tween: gsap.core.Tween | null = null;

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: 'top 94%',
      once: true,
      onEnter: () => {
        tween = gsap.to(counter, {
          value,
          duration: 1.7,
          delay: index * 0.12,
          ease: 'power2.out',
          onUpdate: () => setDisplay(Math.round(counter.value)),
          onComplete: () => setDisplay(value),
        });
      },
    });

    return () => {
      trigger.kill();
      tween?.kill();
    };
  }, [index, value]);

  return (
    <div>
      <p className="font-display text-[2.1rem] font-bold leading-none tracking-[-0.05em] text-white sm:text-5xl lg:text-[3.3rem]">
        <span ref={ref}>{display}</span>
        <span className="text-lime">{suffix}</span>
      </p>
      <p className="mt-2.5 text-[11px] leading-snug text-muted sm:text-sm">{label}</p>
    </div>
  );
}

export function Hero({ scrollTo }: { scrollTo: ScrollTo }) {
  const tiltRef = useRef<HTMLDivElement>(null);
  const rotateX = useRef<((value: number) => void) | null>(null);
  const rotateY = useRef<((value: number) => void) | null>(null);
  const reduceMotion = useRef(false);

  useEffect(() => {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const element = tiltRef.current;
    if (!element || reduceMotion.current) return;

    gsap.set(element, { transformPerspective: 1400 });
    rotateX.current = gsap.quickTo(element, 'rotationX', { duration: 0.8, ease: 'power3.out' });
    rotateY.current = gsap.quickTo(element, 'rotationY', { duration: 0.8, ease: 'power3.out' });

    return () => {
      rotateX.current = null;
      rotateY.current = null;
    };
  }, []);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse' || reduceMotion.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.current?.(x * 10);
    rotateX.current?.(-y * 8);
  };

  const handlePointerLeave = () => {
    rotateX.current?.(0);
    rotateY.current?.(0);
  };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate flex flex-col overflow-hidden pb-5 pt-28 sm:pt-32 lg:min-h-[100svh] lg:pt-32 xl:pt-36"
    >
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-faint absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_78%_62%_at_50%_36%,black,transparent)]" />
        <div className="absolute -right-32 top-[-14%] h-[560px] w-[560px] rounded-full bg-violet/25 blur-[130px]" />
        <div className="absolute -left-44 top-[42%] h-[420px] w-[420px] rounded-full bg-violet/[0.12] blur-[120px]" />
        <div className="absolute bottom-[4%] right-[20%] h-60 w-60 rounded-full bg-lime/[0.055] blur-[95px]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-midnight" />
      </div>

      <div className="wrap relative z-10 flex w-full flex-1 flex-col justify-center">
        <div className="grid items-center gap-12 pb-4 lg:grid-cols-[1.06fr_0.94fr] lg:gap-6 xl:gap-10">
          {/* Copy */}
          <div className="relative z-10 text-center lg:text-left">
            <div
              data-reveal
              className="inline-flex items-center gap-2.5 rounded-full border border-lime/25 bg-lime/[0.07] px-4 py-2 text-[11px] font-medium tracking-wide text-lime sm:text-xs"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              Available for Freelance &amp; Internships
            </div>

            <h1 className="hero-title mt-6 font-display font-bold uppercase text-white lg:mt-7">
              <span className="block" data-reveal data-reveal-delay="0.05">
                ARJUN
              </span>{' '}
              <span className="block pb-1" data-reveal data-reveal-delay="0.12">
                KUMAR<span aria-hidden="true" className="text-lime">.</span>
              </span>
            </h1>

            <div
              className="mt-6 flex flex-col items-center gap-2.5 lg:mt-7 lg:items-start"
              data-reveal
              data-reveal-delay="0.18"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="hidden h-6 w-1 rounded-full bg-lime sm:block" />
                <p className="font-display text-xl font-medium tracking-[-0.02em] text-white sm:text-2xl lg:text-[1.65rem]">
                  Creative Frontend Developer
                </p>
              </div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-muted sm:pl-4 sm:text-[11px]">
                Freelance Designer &amp; Developer
              </p>
            </div>

            <p
              className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base lg:mx-0 lg:text-[17px]"
              data-reveal
              data-reveal-delay="0.24"
            >
              I turn ideas into modern, visually appealing and user-friendly digital experiences.
            </p>

            <div
              className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:mt-9 lg:justify-start"
              data-reveal
              data-reveal-delay="0.3"
            >
              <a
                href="#projects"
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo('#projects');
                }}
                className="btn btn-lime group"
              >
                View My Work
                <ArrowDown
                  size={17}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost group">
                <WhatsappIcon className="h-[18px] w-[18px] text-lime" />
                Let&apos;s Connect
                <span className="text-muted transition-colors group-hover:text-white">— WhatsApp</span>
              </a>
            </div>

            <div
              className="mt-8 flex flex-col items-center gap-2.5 text-xs text-muted sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-4 lg:mt-9 lg:justify-start"
              data-reveal
              data-reveal-delay="0.36"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} aria-hidden="true" className="text-lime" />
                Mirzapur, Uttar Pradesh, India
              </span>
              <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 sm:block" />
              <span>Student | Freelancer | Aspiring Entrepreneur</span>
            </div>
          </div>

          {/* Photo stage */}
          <div className="relative" data-reveal data-reveal-delay="0.2">
            <div ref={tiltRef} className="hero-tilt relative mx-auto w-full max-w-[500px]">
              <div className="hero-photo-float relative">
                <ParticleField className="-inset-x-7 -inset-y-9 sm:-inset-x-14 sm:-inset-y-11 lg:-inset-x-16" />
                <PhotoFrame />

                {/* Floating 3D accents */}
                <span
                  aria-hidden="true"
                  className="float-y absolute -left-8 top-[15%] z-20 hidden h-3 w-3 rounded-full bg-lime shadow-lime-glow sm:block"
                />
                <span
                  aria-hidden="true"
                  className="float-y-delayed absolute -right-6 top-[58%] z-20 hidden h-2 w-2 rounded-full bg-violet-soft shadow-violet-soft sm:block"
                />
                <span
                  aria-hidden="true"
                  className="float-y-delayed absolute right-[4%] top-[2%] z-20 hidden h-16 w-16 rounded-full border border-violet/45 md:block"
                >
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-lime shadow-lime-glow" />
                </span>

                {/* Floating info cards */}
                <div className="float-y absolute -left-3 top-[10%] z-30 hidden items-center gap-2.5 rounded-2xl border border-white/10 bg-midnight/80 px-3.5 py-2.5 shadow-2xl backdrop-blur-xl sm:flex xl:-left-8">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet/25 text-lime" aria-hidden="true">
                    <MapPin size={15} />
                  </span>
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-muted">Based in</span>
                    <span className="block font-display text-xs font-medium text-white">Mirzapur, India</span>
                  </span>
                </div>

                <div className="float-y-delayed absolute -right-2 top-[4%] z-30 hidden items-center gap-2 rounded-2xl border border-white/10 bg-midnight/80 px-3.5 py-2.5 shadow-2xl backdrop-blur-xl sm:flex xl:-right-6">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
                  </span>
                  <span className="font-display text-xs font-medium text-white">Open to work</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated stats */}
        <div
          className="mt-9 grid grid-cols-3 gap-4 border-t border-white/10 pt-7 sm:mt-10 sm:gap-8 sm:pt-8 xl:mt-12"
          data-reveal
          data-reveal-delay="0.1"
        >
          {STATS.map((stat, index) => (
            <StatCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
