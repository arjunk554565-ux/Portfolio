import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/content';

export function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-5xl">
          <div className="text-center" data-reveal>
            <div className="flex justify-center">
              <span className="eyebrow">02 / Education</span>
            </div>
            <h2 className="section-title">Education</h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              A steady path of learning, building and growing through computer science.
            </p>
          </div>

          <ol className="relative mx-auto mt-14 max-w-4xl sm:mt-16">
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-[19px] top-3 w-px bg-gradient-to-b from-violet via-violet/45 to-transparent md:left-1/2 md:-translate-x-1/2"
            />

            {EDUCATION.map((item, index) => (
              <li
                key={item.degree}
                className="relative grid gap-6 pb-10 last:pb-0 md:grid-cols-2 md:gap-x-16 md:pb-14"
                data-reveal
                data-reveal-delay={index * 0.1}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-[19px] top-7 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full md:left-1/2 ${
                    item.current ? 'timeline-dot bg-lime' : 'timeline-dot-violet bg-violet-soft'
                  }`}
                />

                <div
                  className={`pl-12 md:pl-0 ${
                    item.current ? 'md:col-start-2 md:pl-0' : 'md:col-start-1 md:row-start-1 md:pr-0'
                  }`}
                >
                  <article
                    className={`glass card-hover group relative overflow-hidden rounded-[1.75rem] p-6 sm:p-7 ${
                      item.current ? 'md:text-left' : 'md:text-right'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-4 select-none font-display text-[5rem] font-bold leading-none text-white/[0.04] sm:text-[6rem] ${
                        item.current ? 'right-4' : 'left-4'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-16 h-40 w-40 rounded-full bg-violet/20 blur-3xl ${
                        item.current ? '-right-12' : '-left-12'
                      }`}
                    />

                    <div className="relative">
                      <div
                        className={`flex flex-wrap items-center gap-2.5 ${
                          item.current ? '' : 'md:justify-end'
                        }`}
                      >
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold ${
                            item.current
                              ? 'border border-lime/30 bg-lime/10 text-lime'
                              : 'border border-violet/40 bg-violet/15 text-violet-soft'
                          }`}
                        >
                          {item.current && (
                            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
                            </span>
                          )}
                          {item.status}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-muted">
                          {item.meta}
                        </span>
                      </div>

                      <div
                        className={`mt-5 flex items-start gap-3.5 ${
                          item.current ? '' : 'md:flex-row-reverse'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-violet/35 bg-violet/15 text-lime transition-all duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-midnight"
                        >
                          <GraduationCap size={21} strokeWidth={1.8} />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-xl font-semibold leading-snug tracking-[-0.025em] text-white sm:text-[1.45rem]">
                            {item.degree}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.institute}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
