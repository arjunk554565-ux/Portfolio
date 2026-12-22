import { Briefcase, Check, MapPin, User } from 'lucide-react';
import { ABOUT_CARDS, APPROACH_ITEMS, CONTACT } from '../data/content';

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28 lg:py-36">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div data-reveal>
              <span className="eyebrow">01 / About</span>
              <h2 className="section-title">
                About <span className="text-lime">Me</span>
              </h2>
            </div>

            <p
              className="mt-7 max-w-2xl font-display text-lg font-medium leading-[1.6] tracking-[-0.012em] text-white/80 sm:text-xl lg:text-[1.42rem] lg:leading-[1.62]"
              data-reveal
              data-reveal-delay="0.08"
            >
              I&apos;m Arjun Kumar, a <span className="text-white">creative frontend developer</span> and freelance
              designer with an interest in building modern, visually appealing, and user-friendly digital experiences.
              I enjoy combining <span className="text-lime">creativity and technology</span> to transform ideas into
              meaningful digital products.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3" data-reveal-group>
              {ABOUT_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <article
                    key={card.title}
                    data-reveal-item
                    className="glass card-hover group relative flex min-h-[210px] flex-col overflow-hidden rounded-[1.6rem] p-5 sm:p-6"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-violet/25 blur-2xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-60"
                    />
                    <div className="relative flex items-start justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet/35 bg-violet/15 text-lime transition-all duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-midnight">
                        <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className="font-display text-[11px] font-semibold tracking-[0.22em] text-white/30">
                        {card.index}
                      </span>
                    </div>
                    <div className="relative mt-auto pt-8">
                      <h3 className="font-display text-lg font-semibold leading-tight tracking-[-0.025em] text-white">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-[13px] leading-relaxed text-muted">{card.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <aside className="lg:col-span-5" data-reveal data-reveal-delay="0.14">
            <div className="glass relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet/25 blur-3xl"
              />
              <div className="relative">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-lime">My approach</p>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-[1.65rem]">
                  How I turn ideas into reality.
                </h3>

                <ul className="mt-6">
                  {APPROACH_ITEMS.map((item, index) => (
                    <li
                      key={item}
                      className="approach-item flex items-center gap-3.5 rounded-2xl px-1.5 py-3 sm:px-2"
                    >
                      <span className="approach-index inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] font-display text-[11px] font-semibold text-lime transition-colors duration-300">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1 font-display text-[15px] font-medium leading-snug text-white/90">
                        {item}
                      </span>
                      <Check size={15} strokeWidth={2} aria-hidden="true" className="shrink-0 text-lime/70" />
                    </li>
                  ))}
                </ul>

                <div className="mt-6 space-y-4 border-t border-white/10 pt-6">
                  <div className="flex gap-3">
                    <Briefcase size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-lime" />
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">Title</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-white/85">
                        Creative Frontend Developer | Freelance Designer &amp; Developer
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <MapPin size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-lime" />
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">Location</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-white/85">{CONTACT.location}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <User size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-lime" />
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">Status</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-white/85">
                        Student | Freelancer | Aspiring Entrepreneur
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
