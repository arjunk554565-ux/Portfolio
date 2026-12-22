import type { ReactNode } from 'react';
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT, WHATSAPP_URL } from '../data/content';
import { GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons';

type ScrollTo = (target: string | number, offset?: number) => void;

interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  external: boolean;
  ariaLabel: string;
}

export function Contact({ scrollTo }: { scrollTo: ScrollTo }) {
  const contactLinks: ContactLink[] = [
    {
      label: 'Email',
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
      icon: <Mail size={20} strokeWidth={1.8} aria-hidden="true" />,
      external: false,
      ariaLabel: 'Email Arjun Kumar',
    },
    {
      label: 'Phone / WhatsApp',
      value: CONTACT.phoneDisplay,
      href: CONTACT.phoneHref,
      icon: <Phone size={20} strokeWidth={1.8} aria-hidden="true" />,
      external: false,
      ariaLabel: 'Call Arjun Kumar',
    },
    {
      label: 'GitHub',
      value: CONTACT.githubLabel,
      href: CONTACT.github,
      icon: <GithubIcon className="h-[19px] w-[19px]" />,
      external: true,
      ariaLabel: 'Arjun Kumar on GitHub',
    },
    {
      label: 'LinkedIn',
      value: CONTACT.linkedinLabel,
      href: CONTACT.linkedin,
      icon: <LinkedinIcon className="h-[19px] w-[19px]" />,
      external: true,
      ariaLabel: 'Arjun Kumar on LinkedIn',
    },
    {
      label: 'Instagram',
      value: CONTACT.instagramLabel,
      href: CONTACT.instagram,
      icon: <InstagramIcon className="h-[19px] w-[19px]" />,
      external: true,
      ariaLabel: 'Arjun Kumar on Instagram',
    },
  ];

  return (
    <section id="contact" className="relative isolate overflow-hidden pb-8 pt-24 sm:pt-28 lg:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -bottom-48 left-1/2 h-[560px] w-[820px] -translate-x-1/2 rounded-full bg-violet/[0.16] blur-[140px]" />
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-lime/[0.04] blur-[100px]" />
      </div>

      <div className="wrap relative">
        <div className="max-w-5xl" data-reveal>
          <span className="eyebrow">07 / Contact</span>
          <h2 className="mt-6 font-display text-[clamp(2.75rem,8.4vw,7.2rem)] font-bold uppercase leading-[0.9] tracking-[-0.055em] text-white">
            <span className="block">LET&apos;S BUILD</span>{' '}
            <span className="block">SOMETHING</span>{' '}
            <span className="block text-lime">MEANINGFUL.</span>
          </h2>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            I&apos;m open to freelance opportunities, creative collaborations, internships, and interesting technology
            projects.
          </p>
          <p className="mt-5 inline-flex items-start gap-3 font-display text-sm font-medium tracking-tight text-white/85 sm:items-center sm:text-base">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime shadow-lime-glow sm:mt-0" />
            Ideas into Experiences. Creativity into Technology.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-label={link.ariaLabel}
              data-reveal-item
              className="contact-card glass card-hover group"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet/20 blur-2xl"
              />
              <div className="relative flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet/35 bg-violet/15 text-lime transition-all duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-midnight">
                  {link.icon}
                </span>
                <ArrowUpRight
                  size={18}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="mt-1 text-white/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                />
              </div>
              <div className="relative mt-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted sm:text-[11px]">
                  {link.label}
                </p>
                <p className="mt-1.5 font-display text-base font-medium leading-snug text-white [overflow-wrap:anywhere] sm:text-[17px]">
                  {link.value}
                </p>
              </div>
            </a>
          ))}

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message Arjun Kumar on WhatsApp"
            data-reveal-item
            className="contact-card group bg-lime text-midnight transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_26px_70px_-24px_rgba(198,255,62,0.55)]"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-midnight text-lime">
                <WhatsappIcon className="h-5 w-5" />
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-midnight text-lime transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={18} strokeWidth={2.2} aria-hidden="true" />
              </span>
            </div>
            <div className="mt-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-midnight/60 sm:text-[11px]">
                WhatsApp
              </p>
              <p className="mt-1.5 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-midnight sm:text-[1.35rem]">
                Let&apos;s Connect on WhatsApp
              </p>
              <p className="mt-1 text-xs text-midnight/65">Open a chat with a ready message.</p>
            </div>
          </a>
        </div>

        <footer className="mt-20 border-t border-white/10 pb-2 pt-7 sm:mt-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm leading-relaxed text-muted">
              © 2026 Arjun Kumar | Ideas into Experiences. Creativity into Technology.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="inline-flex items-center gap-2 text-xs text-muted">
                <MapPin size={14} aria-hidden="true" className="text-lime" />
                Mirzapur, Uttar Pradesh, India
              </span>
              <button
                type="button"
                onClick={() => scrollTo('#home')}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-display text-xs font-medium text-white/80 transition-colors hover:border-lime/50 hover:text-lime"
              >
                Back to top
                <ArrowUp size={14} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
