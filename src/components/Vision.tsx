import { INTERESTS } from '../data/content';

export function Vision() {
  return (
    <section id="vision" className="relative py-10 sm:py-14 lg:py-20">
      <div className="wrap">
        <div
          className="relative overflow-hidden rounded-[2.25rem] border border-violet/25 bg-charcoal px-6 py-14 sm:rounded-[3rem] sm:px-12 sm:py-16 lg:px-20 lg:py-24"
          data-reveal
        >
          {/* Atmosphere */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="bg-grid-fine absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_80%_at_70%_50%,black,transparent)]" />
            <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-violet/30 blur-[120px]" />
            <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-violet/[0.14] blur-[110px]" />
            <div className="absolute -bottom-44 -right-28 h-[440px] w-[440px] rounded-full border border-violet/20" />
            <div className="absolute -bottom-24 -right-10 h-[300px] w-[300px] rounded-full border border-lime/15" />
            <span className="absolute right-[17%] top-[22%] h-3 w-3 rounded-full bg-lime shadow-lime-glow" />
            <span className="absolute right-[9%] top-[48%] h-2 w-2 rounded-full bg-violet-soft shadow-violet-soft" />
          </div>

          <div className="relative z-10 max-w-4xl">
            <span className="eyebrow">06 / Vision</span>
            <h2 className="section-title">
              My Professional <span className="text-lime">Goal</span>
            </h2>
            <p className="mt-7 max-w-3xl font-display text-[1.65rem] font-medium leading-[1.35] tracking-[-0.025em] text-white/90 sm:text-3xl lg:text-[2.45rem]">
              My vision is to grow as a creative developer, build valuable digital products, and establish
              technology-driven businesses.
            </p>
          </div>

          <div className="relative z-10 mt-10 flex flex-wrap gap-2.5 sm:gap-3">
            {INTERESTS.map((interest) => (
              <span
                key={interest}
                className="interest-pill inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 font-display text-[13px] font-medium text-white/80 backdrop-blur-md sm:px-5 sm:py-3 sm:text-sm"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-lime" />
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
