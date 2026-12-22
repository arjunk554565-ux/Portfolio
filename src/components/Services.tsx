import { Plus } from 'lucide-react';
import { SERVICES } from '../data/content';

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-28 lg:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-48 top-1/3 h-[420px] w-[420px] rounded-full bg-violet/[0.1] blur-[130px]" />
      </div>

      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <span className="eyebrow">04 / Services</span>
            <h2 className="section-title">
              What I can <span className="text-lime">build</span> for you.
            </h2>
          </div>
          <p
            className="max-w-md text-[15px] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end lg:text-base"
            data-reveal
            data-reveal-delay="0.08"
          >
            Design, development and support, shaped around your idea, your audience and your goals.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 md:grid-cols-12 lg:gap-5" data-reveal-group>
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.number}
                data-reveal-item
                className={`service-card glass card-hover group relative flex min-h-[280px] flex-col overflow-hidden rounded-[2rem] p-7 sm:p-8 md:col-span-4 ${
                  service.span
                } ${service.featured ? 'md:min-h-[340px]' : 'md:min-h-[290px]'}`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-violet/20 blur-3xl transition-opacity duration-500 group-hover:bg-violet/35"
                />

                <div className="relative z-10 flex items-start justify-between">
                  <span
                    aria-hidden="true"
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet/35 bg-violet/15 text-lime transition-all duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-midnight group-hover:shadow-lime-glow"
                  >
                    <Icon size={25} strokeWidth={1.7} />
                  </span>
                  <span className="font-display text-sm font-semibold tracking-[0.22em] text-white/35 transition-colors duration-500 group-hover:text-lime">
                    {service.number}
                  </span>
                </div>

                <div className="relative z-10 mt-auto flex items-end justify-between gap-5 pt-12">
                  <div className="min-w-0">
                    <h3
                      className={`font-display font-semibold leading-[1.06] tracking-[-0.03em] text-white ${
                        service.featured ? 'text-[1.7rem] sm:text-[2.1rem]' : 'text-[1.55rem] sm:text-[1.7rem]'
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">{service.description}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mb-0.5 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/55 transition-all duration-500 group-hover:rotate-90 group-hover:border-lime group-hover:bg-lime group-hover:text-midnight sm:flex"
                  >
                    <Plus size={18} strokeWidth={2} />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
