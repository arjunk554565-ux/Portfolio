import { useState } from 'react';
import { MapPin } from 'lucide-react';

/**
 * Hero profile frame. It uses the real photo at public/arjun.jpg, served
 * under the Vite base path. If that file is missing, a typographic "AK."
 * placeholder is shown instead.
 */
export function PhotoFrame() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative z-10 mx-auto w-full max-w-[326px] sm:max-w-[380px] lg:max-w-[400px] xl:max-w-[432px]">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-[110%] w-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/30 blur-[90px]"
      />
      <div className="relative aspect-[4/5] w-full">
        <div
          aria-hidden="true"
          className="absolute -bottom-5 -right-4 left-9 top-10 rounded-[3rem] border border-violet/25 bg-violet/[0.07]"
        />
        <div aria-hidden="true" className="photo-ring" />

        <div className="relative h-full w-full overflow-hidden rounded-[2.6rem] border border-white/10 bg-charcoal shadow-[0_38px_90px_-30px_rgba(0,0,0,0.95)]">
          {!failed ? (
            <img
              src={`${import.meta.env.BASE_URL}arjun.jpg`}
              alt="Arjun Kumar, creative frontend developer and freelance designer"
              width={880}
              height={1100}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover object-[50%_38%] saturate-[1.02]"
            />
          ) : (
            <div
              role="img"
              aria-label="Arjun Kumar"
              className="photo-fallback relative flex h-full w-full flex-col items-center justify-center overflow-hidden"
            >
              <span className="pointer-events-none relative select-none font-display text-[9.5rem] font-bold leading-none tracking-[-0.08em] text-white sm:text-[11rem] xl:text-[12.5rem]">
                AK<span className="text-lime">.</span>
              </span>
              <span className="relative mt-3 font-display text-xs font-medium uppercase tracking-[0.35em] text-white/70 sm:text-sm">
                Arjun Kumar
              </span>
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-midnight/95 via-midnight/30 to-transparent"
          />

          <div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-midnight/70 px-4 py-3 backdrop-blur-xl sm:inset-x-5 sm:bottom-5 sm:px-5">
            <div className="min-w-0">
              <p className="font-display text-sm font-semibold leading-none text-white sm:text-base">
                Arjun Kumar
              </p>
              <p className="mt-1.5 truncate text-[11px] text-muted sm:text-xs">Creative Frontend Developer</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-lime/25 bg-lime/10 px-2.5 py-1 text-[10px] font-medium text-lime">
              <MapPin size={11} aria-hidden="true" />
              India
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
