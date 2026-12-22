import { HERO_MARQUEE } from '../data/content';

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {HERO_MARQUEE.map((item) => (
        <span key={item} className="flex shrink-0 items-center">
          <span className="px-6 py-4 font-display text-lg font-bold uppercase tracking-[-0.02em] text-midnight sm:px-9 sm:py-5 sm:text-2xl lg:text-[1.7rem]">
            {item}
          </span>
          <span aria-hidden="true" className="h-2 w-2 rotate-45 rounded-[2px] bg-midnight sm:h-2.5 sm:w-2.5" />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section aria-label="Core skills and tools" className="relative z-20 -mt-2 overflow-hidden py-6 sm:py-8">
      <div className="relative left-1/2 w-[106vw] -translate-x-1/2 -rotate-[1.4deg] border-y border-midnight/20 bg-lime shadow-[0_20px_60px_-24px_rgba(198,255,62,0.45)]">
        <div className="marquee">
          <div className="marquee-track">
            <MarqueeGroup />
            <MarqueeGroup hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
