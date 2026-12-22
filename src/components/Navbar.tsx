import { useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';

type ScrollTo = (target: string | number, offset?: number) => void;

export function Navbar({ scrollTo }: { scrollTo: ScrollTo }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector<HTMLElement>(link.href)).filter(
      (section): section is HTMLElement => section !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleNav = (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setOpen(false);
    scrollTo(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'border-b border-white/[0.08] bg-midnight/75 shadow-[0_14px_44px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav aria-label="Primary" className="wrap flex h-[72px] items-center justify-between gap-4 lg:h-[84px]">
        <a
          href="#home"
          onClick={(event) => handleNav(event, '#home')}
          aria-label="Arjun Kumar — home"
          className="shrink-0 font-display text-[1.65rem] font-bold leading-none tracking-[-0.06em] text-white transition-colors hover:text-lime"
        >
          AK<span className="text-lime">.</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(event) => handleNav(event, link.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-muted hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-4 -bottom-0.5 h-px origin-left bg-lime transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="#contact"
            onClick={(event) => handleNav(event, '#contact')}
            className="btn btn-lime !px-4 !py-2.5 !text-xs sm:!px-5 sm:!text-sm"
          >
            Hire Me
            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white transition-colors hover:border-violet/60 hover:bg-violet/15 lg:hidden"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="menu-enter lg:hidden">
          <div className="wrap pb-5">
            <div className="glass rounded-3xl bg-midnight/90 p-3 shadow-2xl">
              <ul className="divide-y divide-white/[0.06]">
                {NAV_LINKS.map((link, index) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(event) => handleNav(event, link.href)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-lg font-medium text-white transition-colors hover:bg-white/[0.04] hover:text-lime"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[10px] font-semibold tracking-[0.2em] text-muted">
                          0{index + 1}
                        </span>
                        {link.label}
                      </span>
                      <ArrowUpRight size={17} aria-hidden="true" className="text-lime" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="px-4 pb-2 pt-4 text-[11px] leading-relaxed text-muted">
                Student | Freelancer | Aspiring Entrepreneur
                <br />
                Mirzapur, Uttar Pradesh, India
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
