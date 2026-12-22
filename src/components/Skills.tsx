import { useMemo, useState, type CSSProperties, type FocusEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { Layers, MousePointer2, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS, type SkillCategory } from '../data/content';

type CategoryKey = 'All' | SkillCategory;

const SHORT_CATEGORY: Record<SkillCategory, string> = {
  'Web Development': 'Web',
  'Programming & Database': 'Code + Data',
  'Creative & Design': 'Creative',
  Other: 'Core',
};

/** Angular gap between cards, capped so the full deck spans a 120° semi-circle. */
function getSpacing(count: number) {
  if (count <= 1) return 0;
  const base = count === 2 ? 36 : count === 3 ? 28 : count === 4 ? 24 : count === 5 ? 22 : count === 6 ? 20 : 18;
  return Math.min(base, 120 / (count - 1));
}

export function Skills() {
  const [category, setCategory] = useState<CategoryKey>('All');
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [focused, setFocused] = useState(false);

  const active = hovered || pinned || focused;

  const skills = useMemo(
    () => SKILLS.filter((skill) => category === 'All' || skill.category === category),
    [category],
  );

  const positioned = useMemo(() => {
    const spacing = getSpacing(skills.length);
    const middle = (skills.length - 1) / 2;
    return skills.map((skill, index) => {
      const angle = (index - middle) * spacing;
      const radians = (angle * Math.PI) / 180;
      return {
        ...skill,
        index,
        tx: Math.sin(radians),
        ty: -Math.cos(radians),
        rot: angle * 0.42,
        // Center cards sit in front of the outer wings once the deck fans out.
        zi: Math.round(20 - Math.abs(index - middle)),
      };
    });
  }, [skills]);

  const selectCategory = (key: CategoryKey) => {
    setCategory(key);
    setHovered(false);
    setPinned(false);
    setFocused(false);
  };

  const handlePointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') setHovered(true);
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') setHovered(false);
  };

  const handleFocus = () => setFocused(true);

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
  };

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-y border-white/[0.06] bg-charcoal/70 py-24 sm:py-28 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid-fine absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_55%,black,transparent)]" />
        <div className="absolute left-1/2 top-1/2 h-[440px] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/[0.13] blur-[130px]" />
      </div>

      <div className="wrap relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <span className="eyebrow">03 / Skills</span>
            <h2 className="section-title">
              Skills that keep <span className="text-lime">evolving.</span>
            </h2>
          </div>
          <p
            className="max-w-md text-[15px] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end lg:text-base"
            data-reveal
            data-reveal-delay="0.08"
          >
            From clean interfaces to practical problem-solving, explore the tools and strengths I bring to every
            project. Pick a category, then open the deck.
          </p>
        </div>

        <div
          className="mt-9 flex flex-wrap gap-2.5 sm:mt-10"
          role="group"
          aria-label="Filter skills by category"
          data-reveal
          data-reveal-delay="0.12"
        >
          {SKILL_CATEGORIES.map((item) => {
            const isSelected = category === item.key;
            const count = item.key === 'All' ? SKILLS.length : SKILLS.filter((skill) => skill.category === item.key).length;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => selectCategory(item.key)}
                aria-pressed={isSelected}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 font-display text-xs font-medium transition-all duration-300 sm:text-[13px] ${
                  isSelected
                    ? 'border-lime bg-lime text-midnight shadow-lime-glow'
                    : 'border-white/10 bg-white/[0.03] text-muted hover:border-violet/60 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                    isSelected ? 'bg-midnight/15 text-midnight' : 'bg-white/[0.06] text-white/60'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 sm:mt-8" data-reveal data-reveal-delay="0.08">
          <div className="skills-viewport">
            <div className="absolute inset-x-0 top-1 z-40 flex items-center justify-between gap-3 px-1 sm:top-2">
              <p className="hover-hint items-center gap-2 text-xs text-muted">
                <MousePointer2 size={13} aria-hidden="true" className="text-lime" />
                Hover the deck to fan it out
              </p>
              <p className="touch-hint items-center gap-2 text-xs text-muted">
                <MousePointer2 size={13} aria-hidden="true" className="text-lime" />
                Tap to explore the deck
              </p>
              <button
                type="button"
                onClick={() => setPinned((value) => !value)}
                aria-pressed={pinned}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-midnight/60 px-4 py-2.5 font-display text-xs font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-lime/60 hover:bg-lime hover:text-midnight"
              >
                <Layers size={14} aria-hidden="true" />
                {pinned ? 'Stack it back' : 'Fan the deck'}
              </button>
            </div>

            <div
              key={category}
              className={`skill-stage ${active ? 'is-active' : ''}`}
              onPointerEnter={handlePointerEnter}
              onPointerLeave={handlePointerLeave}
              onFocusCapture={handleFocus}
              onBlurCapture={handleBlur}
            >
              {positioned.map((skill) => {
                const Icon = skill.icon;
                const transformStyle = {
                  '--i': skill.index,
                  '--tx': `calc(var(--fan-radius) * ${skill.tx.toFixed(4)})`,
                  '--ty': `calc(var(--fan-radius) * ${skill.ty.toFixed(4)})`,
                  '--rot': skill.rot.toFixed(2),
                  '--zi': skill.zi,
                } as CSSProperties;

                return (
                  <div
                    key={skill.name}
                    className="skill-slot"
                    data-first={skill.index === 0 ? 'true' : undefined}
                    style={transformStyle}
                  >
                    <article
                      className="skill-card"
                      tabIndex={0}
                      aria-label={`${skill.name}${skill.note ? `, ${skill.note}` : ''}, skill level ${skill.level}%`}
                    >
                      <div className="relative z-10 flex h-full flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <span
                            aria-hidden="true"
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-violet/35 bg-violet/20 text-lime sm:h-9 sm:w-9 xl:h-10 xl:w-10"
                          >
                            <Icon size={17} strokeWidth={1.8} className="xl:h-[19px] xl:w-[19px]" />
                          </span>
                          <span className="pt-1 text-right text-[9px] font-semibold uppercase leading-tight tracking-[0.16em] text-white/35 sm:text-[10px]">
                            {SHORT_CATEGORY[skill.category]}
                          </span>
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <h3 className="font-display text-[15px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-base lg:text-[17px] xl:text-[19px]">
                              {skill.name}
                            </h3>
                            {skill.note && (
                              <span className="rounded-full border border-lime/30 bg-lime/10 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-lime sm:text-[9px]">
                                {skill.note}
                              </span>
                            )}
                          </div>

                          <div className="mt-2.5 flex items-center justify-between text-[10px] sm:text-[11px]">
                            <span className="text-muted">Level</span>
                            <span className="font-display font-semibold text-lime">{skill.level}%</span>
                          </div>
                          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                            <div
                              className="skill-bar-fill h-full rounded-full bg-lime"
                              style={{ '--level': `${skill.level}%` } as CSSProperties}
                            />
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>

            <p className="sr-only" aria-live="polite">
              Showing {skills.length} of {SKILLS.length} skills{active ? '. Deck is fanned out.' : '. Deck is stacked.'}
            </p>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-muted">
          <span>
            Showing <span className="font-semibold text-white">{skills.length}</span> of {SKILLS.length} skills
          </span>
          <span className="inline-flex items-center gap-2">
            <Sparkles size={13} aria-hidden="true" className="text-lime" />
            Built to be explored, not just listed.
          </span>
        </div>
      </div>
    </section>
  );
}
