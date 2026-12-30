import React, { useState } from 'react';
import { EXPERIENCES, PORTFOLIO_IMAGES } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ExperienceSectionProps {
  isActive: boolean;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ isActive }) => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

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

      <div className="section-stage-content relative z-10 w-full max-w-7xl mx-auto px-page-margin py-8 lg:pt-20 lg:pb-6 flex flex-col gap-4">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3.5 items-start">
          {EXPERIENCES.map((exp, index) => {
            const isExpanded = Boolean(expandedIds[exp.id]);
            const extraBullets = exp.bullets.slice(1);
            const hasMore = extraBullets.length > 0;
            const spanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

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
                className={`${spanClass} bg-light-surface-container-lowest border-2 border-light-outline rounded-sm p-4 panel-shadow panel-interactive reveal-panel flex flex-col justify-between gap-3`}
              >
                <div className="flex flex-col gap-2.5">
                  <header className="flex flex-col gap-1 border-b-2 border-light-outline-variant pb-2.5">
                    <div className="flex flex-wrap items-center gap-gutter-xs">
                      <span
                        className={`inline-flex self-start px-gutter-sm py-gutter-xs border-2 border-light-outline font-label text-label-md uppercase ${cohortClasses}`}
                      >
                        {exp.cohort}
                      </span>
                      {exp.prLinks.map((pr) => (
                        <a
                          key={pr.url}
                          href={pr.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${exp.company} pull request ${pr.label}`}
                          className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-light-surface text-light-on-surface border-2 border-light-outline rounded-sm tag-shadow font-label text-label-md uppercase hover:bg-accent hover:text-on-accent transition-colors duration-state-change"
                        >
                          <span>{pr.label}</span>
                          <span
                            className="material-symbols-outlined text-label-lg"
                            aria-hidden="true"
                          >
                            north_east
                          </span>
                        </a>
                      ))}
                    </div>
                    <h3 className="font-headline text-headline-md uppercase text-light-on-surface pt-0.5">
                      {exp.company}
                    </h3>
                    <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                      <p className="font-label text-label-md uppercase text-light-primary">
                        {exp.role}
                      </p>
                      <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                        {exp.focus}
                      </span>
                    </div>
                  </header>

                  <ul className="flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                    <li className="flex items-start gap-gutter-xs">
                      <span
                        className={`material-symbols-outlined text-title-md shrink-0 mt-0.5 ${boltToneClass}`}
                        aria-hidden="true"
                      >
                        bolt
                      </span>
                      <span>{exp.bullets[0]}</span>
                    </li>
                  </ul>

                  {hasMore && (
                    <div
                      id={`exp-details-${exp.id}`}
                      aria-hidden={!isExpanded}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ul className="flex flex-col gap-1.5 pt-0.5 font-body text-body-md text-light-on-surface-variant">
                          {extraBullets.map((bullet, idx) => (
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
                      </div>
                    </div>
                  )}
                </div>

                {hasMore && (
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`exp-details-${exp.id}`}
                    onClick={() => toggleExpanded(exp.id)}
                    className="self-start inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-light-surface text-light-on-surface border-2 border-light-outline rounded-sm tag-shadow font-label text-label-md uppercase hover:bg-accent hover:text-on-accent transition-colors duration-state-change cursor-pointer"
                  >
                    <span>
                      {isExpanded ? 'Show Less' : `Show More (+${extraBullets.length})`}
                    </span>
                    <span
                      className={`material-symbols-outlined text-label-lg transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
