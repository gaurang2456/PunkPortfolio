import React from 'react';
import { ARSENAL_CARDS, PORTFOLIO_IMAGES } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ArsenalSectionProps {
  highlighted?: boolean;
}

export const ArsenalSection: React.FC<ArsenalSectionProps> = ({ highlighted = false }) => {
  return (
    <section
      id="arsenal"
      className="relative overflow-hidden border-b-2 border-light-outline bg-light-surface-container zine-grid shrink-0"
    >
      <ResilientImage
        src={PORTFOLIO_IMAGES.dailyPlanet}
        alt=""
        aria-hidden="true"
        hideOnError
        className="hidden md:block pointer-events-none select-none absolute right-0 bottom-0 w-96 scale-150 origin-bottom-right opacity-35 mix-blend-multiply z-0"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-page-margin py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
        <div
          className={`bg-accent text-on-accent border-2 border-light-outline rounded-sm p-3.5 tag-shadow flex flex-col justify-between gap-gutter-xs ${
            highlighted ? 'arsenal-spotlight' : ''
          }`}
        >
          <span className="font-label text-label-md uppercase">Education</span>
          <h2 className="font-headline text-headline-md uppercase">VIT Bhopal</h2>
          <p className="font-label text-label-md uppercase">B.Tech CSE &apos;28</p>
        </div>

        {ARSENAL_CARDS.map((card) => (
          <div
            key={card.id}
            className={`bg-light-surface-container-lowest border-2 border-light-outline rounded-sm p-3.5 tag-shadow flex flex-col gap-gutter-xs ${
              highlighted ? 'arsenal-spotlight' : ''
            }`}
          >
            <h3
              className={`font-headline text-headline-md uppercase ${
                card.titleTone === 'primary' ? 'text-light-primary' : 'text-light-secondary'
              }`}
            >
              {card.title}
            </h3>
            <p className="font-label text-label-md text-light-on-surface">{card.items}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
