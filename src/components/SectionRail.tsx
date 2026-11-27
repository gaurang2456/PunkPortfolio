import React from 'react';
import { SECTION_SLIDES } from '../utils/sectionSync';

interface SectionRailProps {
  activeSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onStep: (direction: 'prev' | 'next') => void;
}

export const SectionRail: React.FC<SectionRailProps> = ({
  activeSlideIndex,
  onSelectSlide,
  onStep,
}) => {
  const isFirst = activeSlideIndex === 0;
  const isLast = activeSlideIndex === SECTION_SLIDES.length - 1;

  return (
    <aside
      aria-label="Issue page navigation"
      className="hidden min-[1400px]:flex fixed right-3.5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-1.5"
    >
      <button
        type="button"
        onClick={() => onStep('prev')}
        disabled={isFirst}
        aria-label="Previous section"
        className={`w-9 h-8 inline-flex items-center justify-center border-2 border-light-outline rounded-sm transition-colors duration-state-change ${
          isFirst
            ? 'bg-light-surface-container text-light-on-surface-variant opacity-40 cursor-not-allowed'
            : 'bg-light-surface-container-lowest text-light-on-surface tag-shadow hover:bg-light-surface-container cursor-pointer'
        }`}
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          keyboard_arrow_up
        </span>
      </button>

      <div className="flex flex-col items-center gap-1.5 py-1">
        {SECTION_SLIDES.map((slide) => {
          const isActive = slide.index === activeSlideIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSelectSlide(slide.index)}
              aria-label={`Go to page ${slide.pageNumber}: ${slide.label}`}
              aria-current={isActive ? 'step' : undefined}
              title={`${slide.pageNumber} // ${slide.label}`}
              className={`w-9 h-9 inline-flex items-center justify-center border-2 border-light-outline rounded-sm font-label text-label-md uppercase transition-transform duration-state-change cursor-pointer ${
                isActive
                  ? 'bg-accent text-on-accent tag-shadow scale-105'
                  : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              {slide.pageNumber}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onStep('next')}
        disabled={isLast}
        aria-label="Next section"
        className={`w-9 h-8 inline-flex items-center justify-center border-2 border-light-outline rounded-sm transition-colors duration-state-change ${
          isLast
            ? 'bg-light-surface-container text-light-on-surface-variant opacity-40 cursor-not-allowed'
            : 'bg-light-surface-container-lowest text-light-on-surface tag-shadow hover:bg-light-surface-container cursor-pointer'
        }`}
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          keyboard_arrow_down
        </span>
      </button>
    </aside>
  );
};
