import type { ProjectArtwork as ArtworkKind } from '../data/content';

/**
 * Generated, code-drawn cover art for each project card.
 * No stock images and no blue or red colors.
 */
export function ProjectArtwork({ kind }: { kind: ArtworkKind }) {
  switch (kind) {
    case 'portfolio':
      return (
        <div className="project-visual relative h-full w-full overflow-hidden">
          <div aria-hidden="true" className="absolute -right-12 -top-14 h-56 w-56 rounded-full bg-violet/45 blur-3xl" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 right-2 select-none font-display text-[10rem] font-bold leading-none tracking-[-0.08em] text-white/[0.05] sm:text-[13rem]"
          >
            AK.
          </span>

          <div className="absolute left-5 top-5 w-[68%] max-w-[340px] -rotate-[2.5deg] overflow-hidden rounded-2xl border border-white/15 bg-midnight/85 shadow-2xl backdrop-blur-md sm:left-8 sm:top-7 lg:left-8 lg:top-16">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3.5 py-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              <span className="h-1.5 w-1.5 rounded-full bg-violet-soft" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="ml-2 font-display text-[9px] font-semibold tracking-[0.2em] text-white/40">
                ARJUN.DEV
              </span>
            </div>
            <div className="px-4 pb-4 pt-3.5 sm:px-5 sm:pb-5">
              <p className="text-[8px] font-semibold uppercase tracking-[0.24em] text-lime sm:text-[9px]">
                Creative Frontend Developer
              </p>
              <p className="mt-2 font-display text-[2rem] font-bold leading-[0.88] tracking-[-0.05em] text-white sm:text-[2.75rem]">
                ARJUN
                <br />
                KUMAR<span className="text-lime">.</span>
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-lime px-2.5 py-1 text-[8px] font-semibold text-midnight sm:text-[9px]">
                  View My Work
                </span>
                <span className="rounded-full border border-white/15 px-2.5 py-1 text-[8px] text-white/70 sm:text-[9px]">
                  Let&apos;s Connect
                </span>
              </div>
            </div>
          </div>

          <div className="float-y-delayed absolute bottom-14 right-4 hidden w-28 rotate-[5deg] rounded-2xl border border-violet/40 bg-charcoal/90 p-3 shadow-xl backdrop-blur-md sm:block lg:bottom-24 lg:right-8 lg:w-32">
            <p className="text-[8px] uppercase tracking-[0.2em] text-muted">Stats</p>
            <p className="mt-1.5 font-display text-xl font-bold leading-none text-white">
              7<span className="text-lime">+</span>
            </p>
            <p className="mt-1 text-[9px] text-muted">Projects built</p>
            <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[72%] rounded-full bg-lime" />
            </div>
          </div>

          <span
            aria-hidden="true"
            className="float-y absolute right-6 top-7 hidden h-12 w-12 items-center justify-center rounded-full border border-lime/35 bg-lime/10 font-display text-lg text-lime sm:flex"
          >
            ✦
          </span>
        </div>
      );

    case 'beyond':
      return (
        <div className="project-visual relative h-full w-full overflow-hidden">
          <div aria-hidden="true" className="absolute -left-16 top-1/2 h-52 w-52 -translate-y-1/2 rounded-full bg-violet/25 blur-3xl" />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[80%] w-[88%] -translate-x-1/2 -translate-y-1/2 -rotate-[18deg] rounded-[50%] border border-violet/45"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[58%] w-[70%] -translate-x-1/2 -translate-y-1/2 rotate-[24deg] rounded-[50%] border border-lime/25"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[42%] w-[50%] -translate-x-1/2 -translate-y-1/2 -rotate-[5deg] rounded-[50%] border border-white/10"
          />
          <div className="relative z-10 flex h-full flex-col items-center justify-center pb-2 text-center">
            <span className="rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-lime">
              Immersive Web
            </span>
            <p className="text-outline mt-3 -rotate-2 font-display text-[2.7rem] font-bold leading-none tracking-[-0.05em] sm:text-[3.6rem]">
              BEYOND
            </p>
            <p className="-mt-1 rotate-[-2deg] font-display text-xl font-bold uppercase tracking-[0.18em] text-lime sm:text-2xl">
              the screen
            </p>
          </div>
          <span aria-hidden="true" className="float-y absolute left-[16%] top-[18%] h-2.5 w-2.5 rounded-full bg-lime shadow-lime-glow" />
          <span aria-hidden="true" className="float-y-delayed absolute right-[15%] top-[26%] h-2 w-2 rounded-full bg-white/60" />
          <span aria-hidden="true" className="float-y absolute bottom-[22%] right-[12%] h-14 w-14 rounded-full border border-lime/25" />
        </div>
      );

    case 'gtg':
      return (
        <div className="project-visual relative h-full w-full overflow-hidden">
          <div className="bg-grid-fine absolute inset-0 opacity-60" />
          <div aria-hidden="true" className="absolute -right-10 top-6 h-44 w-44 rounded-full bg-lime/10 blur-3xl" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-2 select-none font-display text-[5.2rem] font-bold leading-none tracking-[-0.08em] text-white/[0.055] sm:text-[7rem]"
          >
            G→G
          </span>
          <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-lime sm:left-8 sm:top-8 lg:top-16">
            Get To Grow
          </div>

          <div className="absolute bottom-[78px] left-7 flex items-end gap-2.5 sm:left-9 sm:gap-3 lg:bottom-24">
            {[28, 44, 62, 82, 104].map((height, index) => (
              <span
                key={height}
                aria-hidden="true"
                style={{ height: `${height}px` }}
                className={`w-3.5 rounded-t-md sm:w-4 ${index >= 3 ? 'bg-lime' : 'bg-violet/70'}`}
              />
            ))}
          </div>

          <div className="absolute bottom-[84px] left-[8.2rem] right-8 hidden items-center gap-2 sm:flex lg:bottom-28">
            <span className="h-px flex-1 bg-gradient-to-r from-lime/60 to-transparent" />
            <span className="rounded-full border border-white/10 bg-midnight/70 px-2.5 py-1 text-[9px] text-white/65">Learn</span>
            <span className="rounded-full border border-white/10 bg-midnight/70 px-2.5 py-1 text-[9px] text-white/65">Build</span>
            <span className="rounded-full border border-violet/40 bg-violet/20 px-2.5 py-1 text-[9px] text-lime">Grow</span>
          </div>
        </div>
      );

    case 'resume':
      return (
        <div className="project-visual relative h-full w-full overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute right-[-18%] top-1/2 aspect-square w-[96%] -translate-y-1/2 rounded-full border border-violet/25"
          />
          <div
            aria-hidden="true"
            className="absolute right-[-6%] top-1/2 aspect-square w-[74%] -translate-y-1/2 rounded-full border border-violet/20"
          />
          <div
            aria-hidden="true"
            className="absolute right-[6%] top-1/2 aspect-square w-[52%] -translate-y-1/2 rounded-full border border-white/[0.07]"
          />
          <div aria-hidden="true" className="absolute -right-16 top-8 h-52 w-52 rounded-full bg-violet/20 blur-3xl" />

          <div className="absolute bottom-[24%] left-5 hidden w-28 -rotate-[5deg] rounded-xl border border-white/10 bg-midnight/85 p-3 shadow-xl sm:block lg:bottom-[42%] lg:left-8 lg:w-32">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-muted">Resume.pdf</span>
              <span className="h-2 w-2 rounded-full bg-lime" />
            </div>
            <div className="mt-3 h-1.5 w-16 rounded-full bg-white/25" />
            <div className="mt-2.5 space-y-1.5">
              <div className="h-1 w-full rounded-full bg-white/10" />
              <div className="h-1 w-5/6 rounded-full bg-white/10" />
              <div className="h-1 w-2/3 rounded-full bg-white/10" />
            </div>
            <div className="mt-3 flex flex-wrap gap-1">
              <span className="rounded bg-lime/15 px-1.5 py-0.5 text-[8px] text-lime">ATS</span>
              <span className="rounded bg-violet/25 px-1.5 py-0.5 text-[8px] text-violet-soft">AI</span>
              <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[8px] text-white/60">CV</span>
            </div>
          </div>

          <div className="absolute left-1/2 top-[42%] z-10 h-32 w-32 -translate-x-1/2 -translate-y-1/2 sm:h-40 sm:w-40 lg:left-[62%] lg:top-1/2">
            <div className="relative h-full w-full">
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7" />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#C6FF3E"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray="314"
                  strokeDashoffset="25"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-3xl font-bold leading-none tracking-[-0.05em] text-white sm:text-4xl">
                  92
                </span>
                <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.22em] text-lime">Match</span>
              </div>
            </div>
          </div>

          <span className="absolute right-6 top-6 rounded-full border border-lime/25 bg-lime/10 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.2em] text-lime lg:right-8 lg:top-[5.25rem]">
            ATS Score
          </span>
        </div>
      );

    case 'vayu':
      return (
        <div className="project-visual relative h-full w-full overflow-hidden">
          <div aria-hidden="true" className="absolute -left-10 top-0 h-44 w-44 rounded-full bg-violet/35 blur-3xl" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-3 select-none font-display text-[3.6rem] font-bold leading-none tracking-[-0.06em] text-white/[0.055] sm:text-[5rem]"
          >
            VAYU
          </span>

          <svg
            viewBox="0 0 600 300"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M-20 170 C 90 60, 170 240, 300 150 S 470 60, 620 150"
              fill="none"
              stroke="rgba(124,58,237,0.8)"
              strokeWidth="2"
            />
            <path
              d="M-20 205 C 110 95, 220 270, 340 170 S 500 95, 620 170"
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1.5"
            />
            <path
              d="M-20 110 C 110 190, 200 40, 330 120 S 500 200, 620 95"
              fill="none"
              stroke="rgba(198,255,62,0.3)"
              strokeWidth="1.5"
            />
            <path
              d="M0 150 H150 L175 122 L198 205 L228 84 L258 168 L282 150 H600"
              fill="none"
              stroke="#C6FF3E"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
          </svg>

          <div className="absolute left-6 top-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-lime sm:left-8 sm:top-7 lg:top-[5.25rem]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
            Flow / Pulse
          </div>
          <span aria-hidden="true" className="float-y absolute left-[36%] top-[22%] h-2.5 w-2.5 rounded-full bg-lime shadow-lime-glow" />
          <span aria-hidden="true" className="float-y-delayed absolute left-[74%] top-[40%] h-2 w-2 rounded-full bg-violet-soft shadow-violet-soft" />
        </div>
      );

    case 'landing':
      return (
        <div className="project-visual relative h-full w-full overflow-hidden">
          <div className="bg-grid-fine absolute inset-0 opacity-70" />
          <div aria-hidden="true" className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-violet/35 blur-3xl" />

          <div className="absolute left-1/2 top-[13%] flex -translate-x-1/2 items-end gap-2.5 sm:gap-3 lg:top-[24%] lg:origin-top lg:scale-[0.9]">
            {/* Desktop wireframe */}
            <div className="w-[128px] overflow-hidden rounded-xl border border-white/15 bg-midnight/90 shadow-2xl">
              <div className="flex gap-1 border-b border-white/10 px-2 py-1.5">
                <span className="h-1 w-1 rounded-full bg-lime" />
                <span className="h-1 w-1 rounded-full bg-violet-soft" />
                <span className="h-1 w-1 rounded-full bg-white/20" />
              </div>
              <div className="p-2.5">
                <div className="h-1.5 w-14 rounded-full bg-lime/80" />
                <div className="mt-2 h-1 w-full rounded-full bg-white/15" />
                <div className="mt-1.5 h-1 w-3/4 rounded-full bg-white/10" />
                <div className="mt-3 flex gap-1.5">
                  <span className="h-4 w-10 rounded-full bg-lime" />
                  <span className="h-4 w-7 rounded-full border border-white/15" />
                </div>
              </div>
            </div>

            {/* Tablet wireframe */}
            <div className="w-[56px] overflow-hidden rounded-lg border border-violet/50 bg-midnight/90 shadow-xl">
              <div className="p-2">
                <div className="h-1.5 w-8 rounded-full bg-violet-soft/80" />
                <div className="mt-2 h-1 w-full rounded-full bg-white/15" />
                <div className="mt-1.5 h-1 w-2/3 rounded-full bg-white/10" />
                <div className="mt-2.5 h-3 w-8 rounded-full bg-lime" />
              </div>
            </div>

            {/* Phone wireframe */}
            <div className="w-[34px] overflow-hidden rounded-lg border border-lime/35 bg-midnight/90 shadow-xl">
              <div className="p-1.5">
                <div className="h-1 w-5 rounded-full bg-lime/80" />
                <div className="mt-1.5 h-1 w-full rounded-full bg-white/15" />
                <div className="mt-1 h-1 w-3/4 rounded-full bg-white/10" />
                <div className="mt-2 h-2.5 w-full rounded-full bg-violet/60" />
              </div>
            </div>
          </div>

          <span className="absolute bottom-[74px] left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.26em] text-white/30">
            Every screen. One vision.
          </span>
        </div>
      );

    case 'js':
    default:
      return (
        <div className="project-visual relative h-full w-full overflow-hidden">
          <div aria-hidden="true" className="absolute -right-12 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-violet/25 blur-3xl" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-1 top-1/2 -translate-y-1/2 select-none font-display text-[8rem] font-bold leading-none tracking-[-0.06em] text-white/[0.06] sm:text-[10rem]"
          >
            {'{ }'}
          </span>

          <div className="absolute left-6 top-6 rounded-xl border border-white/10 bg-midnight/85 px-3 py-2 font-mono text-[10px] text-white/70 shadow-xl backdrop-blur-md sm:left-9 sm:top-8 sm:text-[11px] lg:top-[5.25rem]">
            <span className="text-lime">const</span> idea = <span className="text-violet-soft">build</span>();
          </div>
          <div className="float-y-delayed absolute left-10 top-[42%] rounded-xl border border-violet/35 bg-violet/15 px-3 py-2 font-mono text-[10px] text-white/80 shadow-xl backdrop-blur-md sm:left-16 sm:text-[11px]">
            click <span className="text-lime">→</span> create()
          </div>
          <div className="float-y absolute left-8 top-[64%] hidden rounded-xl border border-lime/25 bg-midnight/80 px-3 py-2 font-mono text-[10px] text-lime shadow-xl backdrop-blur-md sm:left-24 sm:block">
            learn().again()
          </div>
          <div aria-hidden="true" className="absolute right-7 top-9 flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-lime" />
            <span className="h-2 w-2 rounded-full bg-violet-soft" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
        </div>
      );
  }
}
