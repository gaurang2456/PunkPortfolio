import React from 'react';
import { EXPERIENCES, PORTFOLIO_IMAGES } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ExperienceSectionProps {
  isActive: boolean;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ isActive }) => {
  return (
    <section
      id="experience"
      data-slide-index="2"
      data-active={isActive ? 'true' : 'false'}
      className="section-stage lg:min-h-full lg:snap-start lg:snap-always relative overflow-hidden border-b-2 border-light-outline bg-light-surface zine-grid flex flex-col justify-center"
    >
      <ResilientImage
        src={PORTFOLIO_IMAGES.jimmyOlsen}
        alt=""
        aria-hidden="true"
        hideOnError
        className="hidden md:block pointer-events-none select-none absolute left-12 lg:left-24 top-0 w-64 lg:w-72 origin-top-left opacity-55 mix-blend-multiply z-0"
      />
      <ResilientImage
        src={PORTFOLIO_IMAGES.dailyPlanet}
        alt=""
        aria-hidden="true"
        hideOnError
        className="hidden md:block pointer-events-none select-none absolute left-4 lg:left-8 top-[54%] -translate-y-1/2 w-64 lg:w-72 origin-left opacity-45 mix-blend-multiply z-0"
      />
      <ResilientImage
        src={PORTFOLIO_IMAGES.perryWhite}
        alt=""
        aria-hidden="true"
        hideOnError
        className="hidden md:block pointer-events-none select-none absolute right-12 lg:right-24 top-0 w-64 lg:w-72 origin-top-right opacity-55 mix-blend-multiply z-0"
      />

      <div className="section-stage-content relative z-10 w-full max-w-7xl mx-auto px-page-margin py-8 lg:pt-24 lg:pb-6 flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b-2 border-light-outline pb-3">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-light-primary">
              Section 02 // Field Log
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-light-on-surface">
              Open Source Experience
            </h2>
          </div>
        </div>

        <div className="flex flex-col gap-3.5">
          {EXPERIENCES.map((exp) => {
            const cohortClasses =
              exp.cohortTone === 'accent'
                ? 'bg-accent text-on-accent'
                : exp.cohortTone === 'primary'
                  ? 'bg-light-primary-container text-light-on-primary-container'
                  : 'bg-light-secondary-container text-light-on-secondary-container';

            const boltToneClass =
              exp.bulletTone === 'primary' ? 'text-light-primary' : 'text-light-secondary';

            return (
              <article
                key={exp.id}
                className="bg-light-surface-container-lowest border-2 border-light-outline rounded-sm p-4 lg:px-5 lg:py-4 panel-shadow panel-interactive reveal-panel grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
              >
                <header className="lg:col-span-4 flex flex-col gap-1 border-b-2 lg:border-b-0 lg:border-r-2 border-light-outline-variant pb-3 lg:pb-0 lg:pr-gutter-lg">
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <span
                      className={`inline-flex self-start px-gutter-sm py-gutter-xs border-2 border-light-outline font-label text-label-md uppercase ${cohortClasses}`}
                    >
                      {exp.cohort}
                    </span>
                    <a
                      href={exp.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${exp.company} pull request ${exp.prLabel}`}
                      className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-light-surface text-light-on-surface border-2 border-light-outline rounded-sm tag-shadow font-label text-label-md uppercase hover:bg-accent hover:text-on-accent transition-colors duration-state-change"
                    >
                      <span>{exp.prLabel}</span>
                      <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                        north_east
                      </span>
                    </a>
                  </div>
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-light-on-surface">
                    {exp.company}
                  </h3>
                  <p className="font-label text-label-md uppercase text-light-primary">
                    {exp.role}
                  </p>
                  <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                    {exp.focus}
                  </span>
                </header>

                <ul className="lg:col-span-8 flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-gutter-xs">
                      <span
                        className={`material-symbols-outlined text-title-md shrink-0 mt-0.5 ${boltToneClass}`}
                        aria-hidden="true"
                      >
                        bolt
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
