import React, { useRef, useState } from 'react';
import {
  PORTFOLIO_IMAGES,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  isActive: boolean;
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All (3)' },
  { id: 'ai', label: 'AI & AST' },
  { id: 'fullstack', label: 'Full-Stack' },
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  isActive,
  onSelectProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [flybyActive, setFlybyActive] = useState(false);
  const [flybyKey, setFlybyKey] = useState(0);
  const timerRef = useRef<number | null>(null);

  const triggerKryptonDuoEasterEgg = () => {
    setFlybyKey((k) => k + 1);
    setFlybyActive(true);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setFlybyActive(false);
    }, 1400);
  };

  const visibleProjects = PROJECTS.filter((project) =>
    activeFilter === 'all' ? true : project.categories.includes(activeFilter)
  );

  return (
    <section
      id="projects"
      data-slide-index="1"
      data-active={isActive ? 'true' : 'false'}
      className="section-stage lg:min-h-full lg:snap-start lg:snap-always relative overflow-hidden border-b-2 border-light-outline bg-light-surface-container-low zine-grid flex flex-col justify-center"
    >
      {/* Superman & Krypto Easter Egg */}
      <button
        type="button"
        onClick={triggerKryptonDuoEasterEgg}
        title="Click Kal-El & Krypto or Kara to fly together!"
        aria-label="Trigger Kal-El and Krypto flyby easter egg"
        className="hidden md:block cursor-pointer select-none absolute left-[8px] top-0 w-72 z-20 bg-transparent border-0 p-0 focus-visible:outline-2 focus-visible:outline-light-primary"
      >
        <ResilientImage
          key={`superman-${flybyKey}`}
          src={PORTFOLIO_IMAGES.supermanKrypto}
          alt="Ink sketch of Superman smiling with Krypto the Superdog — click for synchronized easter egg"
          hideOnError
          className={`w-full opacity-55 mix-blend-multiply transition-opacity duration-state-change hover:opacity-90 ${
            flybyActive ? 'superman-flyby' : ''
          }`}
        />
      </button>

      {flybyActive && (
        <div
          id="superman-toast"
          className="pointer-events-none absolute left-[8px] top-4 bg-light-primary-container text-light-on-primary-container border-2 border-light-outline rounded-full px-gutter-md py-gutter-xs tag-shadow font-label text-label-md uppercase z-30"
        >
          LOOK! UP IN THE SKY! // KAL-EL &amp; KRYPTO
        </div>
      )}

      {/* Supergirl Easter Egg */}
      <button
        type="button"
        onClick={triggerKryptonDuoEasterEgg}
        title="Click Kara or Kal-El & Krypto to fly together!"
        aria-label="Trigger Kara Zor-El flyby easter egg"
        className="hidden md:block cursor-pointer select-none absolute right-[8px] top-0 w-72 z-20 bg-transparent border-0 p-0 focus-visible:outline-2 focus-visible:outline-light-secondary"
      >
        <ResilientImage
          key={`supergirl-${flybyKey}`}
          src={PORTFOLIO_IMAGES.supergirlSketch}
          alt="Supergirl sketch — click for synchronized easter egg"
          hideOnError
          className={`w-full opacity-55 mix-blend-multiply transition-opacity duration-state-change hover:opacity-90 ${
            flybyActive ? 'supergirl-flyby' : ''
          }`}
        />
      </button>

      {flybyActive && (
        <div
          id="supergirl-toast"
          className="pointer-events-none absolute right-[8px] top-4 bg-light-secondary-container text-light-on-secondary-container border-2 border-light-outline rounded-full px-gutter-md py-gutter-xs tag-shadow font-label text-label-md uppercase z-30"
        >
          UP, UP &amp; AWAY! // KARA
        </div>
      )}

      <div className="section-stage-content relative z-10 w-full max-w-7xl mx-auto px-page-margin py-8 lg:py-8 flex flex-col gap-6">
        {/* Section Heading + Filter Chips */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b-2 border-light-outline pb-5">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-light-secondary">
              Section 01 // Shipped Systems
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-light-on-surface">
              Projects Grid
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter projects"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`filter-chip inline-flex items-center px-gutter-md py-gutter-xs border-2 border-light-outline rounded-sm font-label text-label-md uppercase cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                    isSelected
                      ? 'bg-accent text-on-accent tag-shadow'
                      : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Comic Strip Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleProjects.map((project) => (
            <article
              key={`${project.id}-${activeFilter}`}
              className="project-card glitch-card group h-full bg-light-surface-container-lowest border-2 border-light-outline rounded-sm panel-shadow panel-interactive panel-pop flex flex-col justify-between overflow-hidden"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect ${project.title} architecture dossier`}
                  className="w-full block text-left glitch-media border-b-2 border-light-outline bg-light-surface-container overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <ResilientImage
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full aspect-video object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]"
                  />
                </button>
                <div className="p-5 flex flex-col gap-3">
                  <header className="flex flex-col gap-gutter-xs">
                    <span
                      className={`font-label text-label-md uppercase ${
                        project.kickerTone === 'primary'
                          ? 'text-light-primary'
                          : 'text-light-secondary'
                      }`}
                    >
                      {project.kicker}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="glitch-title font-headline text-headline-md uppercase text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">
                        {project.title}
                      </h3>
                    </button>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-gutter-xs">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-gutter-sm py-gutter-xs bg-light-surface-container border-2 border-light-outline font-label text-label-md uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <footer className="p-5 pt-3.5 border-t-2 border-light-outline-variant flex flex-wrap items-center gap-gutter-sm">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-light-primary-container text-light-on-primary-container border-2 border-light-outline rounded-sm tag-shadow font-label text-label-md uppercase hover:opacity-95"
                >
                  <span>View Live App</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    north_east
                  </span>
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-light-surface text-light-on-surface border-2 border-light-outline rounded-sm tag-shadow font-label text-label-md uppercase hover:bg-light-surface-container"
                >
                  <span>GitHub</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    code
                  </span>
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
