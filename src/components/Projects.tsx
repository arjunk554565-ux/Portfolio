import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type Project } from '../data/content';
import { GithubIcon } from './BrandIcons';
import { ProjectArtwork } from './ProjectArtwork';

interface OverlayStyle {
  pad: string;
  title: string;
  story: string;
  chips: string;
  chip: string;
  buttons: string;
  button: string;
  baseTitle: string;
}

const OVERLAY_STYLES: Record<Project['size'], OverlayStyle> = {
  feature: {
    pad: 'p-6 sm:p-8 lg:p-8',
    title: 'text-2xl sm:text-3xl lg:text-[2.35rem] lg:leading-[1.04]',
    story: 'mt-3 text-sm leading-relaxed sm:text-[15px] lg:mt-4 lg:max-w-xl',
    chips: 'mt-4 lg:mt-5',
    chip: '',
    buttons: 'mt-5 gap-2.5',
    button: 'lg:px-5 lg:py-3 lg:text-[13px]',
    baseTitle: 'text-3xl sm:text-4xl lg:text-[2.6rem]',
  },
  tall: {
    pad: 'p-6 sm:p-8 lg:p-8',
    title: 'text-2xl sm:text-3xl lg:text-[2.1rem] lg:leading-[1.06]',
    story: 'mt-3 text-sm leading-relaxed sm:text-[15px] lg:mt-4 lg:max-w-md',
    chips: 'mt-4 lg:mt-5',
    chip: '',
    buttons: 'mt-5 gap-2.5',
    button: 'lg:px-5 lg:py-3 lg:text-[13px]',
    baseTitle: 'text-2xl sm:text-3xl lg:text-[2.15rem]',
  },
  wide: {
    pad: 'p-6 sm:p-7 lg:px-6 lg:py-5',
    title: 'text-2xl sm:text-3xl lg:text-[1.42rem] lg:leading-tight xl:text-[1.55rem]',
    story: 'mt-2.5 text-sm leading-relaxed lg:mt-2 lg:line-clamp-2 lg:text-[12.5px] lg:leading-snug',
    chips: 'mt-3.5 lg:mt-3',
    chip: '',
    buttons: 'mt-4 gap-2 lg:mt-3.5',
    button: '',
    baseTitle: 'text-2xl sm:text-[1.75rem]',
  },
  medium: {
    pad: 'p-6 sm:p-7 lg:px-6 lg:py-5',
    title: 'text-2xl sm:text-3xl lg:text-[1.5rem] lg:leading-tight xl:text-[1.65rem]',
    story: 'mt-2.5 text-sm leading-relaxed lg:mt-2 lg:line-clamp-2 lg:text-[12.5px] lg:leading-snug',
    chips: 'mt-3.5 lg:mt-3',
    chip: '',
    buttons: 'mt-4 gap-2 lg:mt-3.5',
    button: '',
    baseTitle: 'text-2xl sm:text-[1.75rem]',
  },
  small: {
    pad: 'p-6 sm:p-7 lg:px-5 lg:py-4',
    title: 'text-2xl sm:text-3xl lg:text-[1.08rem] lg:leading-tight xl:text-[1.18rem]',
    story: 'mt-2.5 text-sm leading-relaxed lg:mt-1.5 lg:line-clamp-3 lg:text-[10.5px] lg:leading-[1.45]',
    chips: 'mt-3.5 lg:mt-2 lg:gap-1',
    chip: 'lg:px-2 lg:py-[3px] lg:text-[9.5px]',
    buttons: 'mt-4 gap-2 lg:mt-2.5 lg:gap-1.5',
    button: 'lg:px-3 lg:py-2 lg:text-[11px] lg:gap-1',
    baseTitle: 'text-xl sm:text-2xl lg:text-[1.45rem]',
  },
};

function ProjectCard({ project }: { project: Project }) {
  const tiltRef = useRef<HTMLDivElement>(null);
  const styles = OVERLAY_STYLES[project.size];
  const showSummary = project.size === 'feature' || project.size === 'tall';

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (!window.matchMedia('(hover: hover) and (min-width: 1024px)').matches) return;
    const element = tiltRef.current;
    if (!element) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    element.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
    element.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    const element = tiltRef.current;
    if (!element) return;
    element.style.setProperty('--rx', '0deg');
    element.style.setProperty('--ry', '0deg');
  };

  return (
    <article
      className={`project-card group ${project.span}`}
      tabIndex={0}
      data-reveal-item
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      aria-label={`${project.title} — ${project.category}`}
    >
      <div ref={tiltRef} className="project-tilt">
        <div className="project-art">
          <ProjectArtwork kind={project.artwork} />
        </div>

        {/* Visible base layer on desktop. The overlay below holds the accessible content. */}
        <div className="project-base" aria-hidden="true">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex h-8 items-center justify-center rounded-full border border-white/15 bg-midnight/60 px-3 font-display text-xs font-semibold text-lime backdrop-blur-md">
                {project.number}
              </span>
              <span className="rounded-full border border-white/10 bg-midnight/55 px-3 py-1.5 text-[11px] font-medium text-white/70 backdrop-blur-md">
                {project.category}
              </span>
            </div>
            <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-midnight/50 text-white/70 backdrop-blur-md sm:inline-flex">
              <ArrowUpRight size={17} />
            </span>
          </div>
          <div>
            <p
              className={`font-display font-semibold leading-[1.02] tracking-[-0.035em] text-white ${styles.baseTitle}`}
            >
              {project.title}
            </p>
            {showSummary && (
              <p className="mt-3 line-clamp-1 max-w-lg text-sm text-muted">{project.summary}</p>
            )}
          </div>
        </div>

        {/* Story, tech stack and links */}
        <div className={`project-overlay ${styles.pad}`} data-size={project.size}>
          <h3 className={`font-display font-semibold tracking-[-0.03em] text-white ${styles.title}`}>
            {project.title}
          </h3>
          <p className={`text-muted ${styles.story}`}>{project.story}</p>

          <div className={`flex flex-wrap gap-1.5 ${styles.chips}`}>
            {project.tech.map((item) => (
              <span key={item} className={`project-chip ${styles.chip}`}>
                {item}
              </span>
            ))}
          </div>

          <div className={`flex flex-wrap items-center gap-2 ${styles.buttons}`}>
            <a
              href={project.viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-1.5 rounded-full bg-lime px-4 py-2.5 font-display text-xs font-semibold text-midnight transition-all duration-300 hover:bg-lime-soft ${styles.button}`}
            >
              View Project
              <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 font-display text-xs font-semibold text-white transition-all duration-300 hover:border-violet/60 hover:bg-violet/15 ${styles.button}`}
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-28 lg:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-52 top-8 h-[460px] w-[460px] rounded-full bg-violet/[0.11] blur-[140px]" />
      </div>

      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8" data-reveal>
            <span className="eyebrow">05 / Projects</span>
            <h2 className="section-title">
              Selected work, <span className="text-lime">built with intent.</span>
            </h2>
          </div>
          <p
            className="max-w-md text-[15px] leading-relaxed text-muted lg:col-span-4 lg:justify-self-end lg:text-base"
            data-reveal
            data-reveal-delay="0.08"
          >
            Seven projects. Different ideas. One goal: turning concepts into experiences people can use and remember.
          </p>
        </div>

        <div
          className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 lg:auto-rows-[272px] lg:grid-cols-12 lg:gap-5"
          data-reveal-group
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
