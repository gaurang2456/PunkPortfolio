import React, { useEffect, useRef, useState } from 'react';
import { MARQUEE_ITEMS, PORTFOLIO_IMAGES } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  isActive: boolean;
  onNavigate: (target: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isActive, onNavigate }) => {
  const heroPanelRef = useRef<HTMLElement | null>(null);
  const [tiltTransform, setTiltTransform] = useState<string>('');
  const [prefersReduced, setPrefersReduced] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReduced(mq.matches);
      const listener = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
      mq.addEventListener('change', listener);
      return () => mq.removeEventListener('change', listener);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !heroPanelRef.current) return;
    const rect = heroPanelRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltTransform(
      `perspective(900px) rotateY(${(x * 6).toFixed(2)}deg) rotateX(${(-y * 6).toFixed(
        2
      )}deg) translate(-3px, -3px)`
    );
  };

  const handleMouseLeave = () => {
    setTiltTransform('');
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <section
      id="intro"
      data-slide-index="0"
      data-active={isActive ? 'true' : 'false'}
      className="section-stage min-h-full lg:snap-start lg:snap-always relative overflow-hidden border-b-2 border-light-outline bg-light-surface zine-grid flex flex-col justify-between"
    >
      <ResilientImage
        src={PORTFOLIO_IMAGES.metropolisGlobe}
        alt=""
        aria-hidden="true"
        hideOnError
        className="hidden md:block pointer-events-none select-none absolute right-0 top-0 w-96 scale-125 origin-top-right opacity-30 mix-blend-multiply z-0"
      />

      <div className="section-stage-content relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-page-margin py-6 lg:py-8 flex flex-col gap-gutter-lg">
          {/* Edition Strip */}
          <div className="hero-slam-1 flex flex-wrap items-center justify-between gap-gutter-sm border-b-2 border-light-outline pb-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-light-secondary-container text-light-on-secondary-container border-2 border-light-outline rounded-sm tag-shadow">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  bolt
                </span>
                <span className="font-label text-label-md uppercase">Metropolis Punk Edition</span>
              </span>
              <span className="px-gutter-md py-gutter-xs bg-light-surface-container-lowest border-2 border-light-outline rounded-sm font-label text-label-md uppercase">
                VIT Bhopal // B.Tech CSE &apos;28
              </span>
            </div>
            <span className="font-label text-label-md uppercase text-light-primary">
              Vol. 25 // Open for 2026 Internships
            </span>
          </div>

          {/* Split Front-Page Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <h1 className="hero-slam-2 font-display text-display-lg-mobile md:text-display-lg uppercase text-light-on-surface text-balance">
                GAURANG KISHORE
              </h1>
              <p className="hero-slam-2 font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Software engineer and open-source contributor crafting AI repository intelligence,
                resilient Spring Boot backends, and concurrent LLM inference runtimes.
              </p>

              {/* Primary Actions */}
              <div className="hero-slam-3 flex flex-wrap items-center gap-gutter-md">
                <a
                  href="#projects"
                  onClick={(e) => handleNavClick(e, 'projects')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-light-primary-container text-light-on-primary-container border-2 border-light-outline rounded-sm btn-shadow"
                >
                  <span className="font-label text-label-lg uppercase">Inspect Projects</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_downward
                  </span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, 'contact')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline rounded-sm btn-shadow"
                >
                  <span className="font-label text-label-lg uppercase">Send Dispatch</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    mail
                  </span>
                </a>
              </div>

              {/* 3-Card Direction Bar */}
              <div className="hero-slam-4 grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-xs items-stretch">
                <a
                  href="#projects"
                  onClick={(e) => handleNavClick(e, 'projects')}
                  className="h-full bg-light-surface-container-lowest border-2 border-light-outline rounded-sm p-gutter-md btn-shadow flex flex-col justify-between gap-gutter-xs"
                >
                  <header className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-label text-label-md uppercase text-light-primary">
                      01 // Projects
                    </span>
                    <span
                      className="material-symbols-outlined text-title-md text-light-primary"
                      aria-hidden="true"
                    >
                      north_east
                    </span>
                  </header>
                  <p className="font-title text-title-md text-light-on-surface">
                    CodeGraph &amp; More
                  </p>
                </a>

                <a
                  href="#experience"
                  onClick={(e) => handleNavClick(e, 'experience')}
                  className="h-full bg-light-surface-container-lowest border-2 border-light-outline rounded-sm p-gutter-md btn-shadow flex flex-col justify-between gap-gutter-xs"
                >
                  <header className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-label text-label-md uppercase text-light-secondary">
                      02 // Experience
                    </span>
                    <span
                      className="material-symbols-outlined text-title-md text-light-secondary"
                      aria-hidden="true"
                    >
                      north_east
                    </span>
                  </header>
                  <p className="font-title text-title-md text-light-on-surface">3 YC OSS Teams</p>
                </a>

                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, 'contact')}
                  className="h-full bg-light-surface-container-lowest border-2 border-light-outline rounded-sm p-gutter-md btn-shadow flex flex-col justify-between gap-gutter-xs"
                >
                  <header className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-label text-label-md uppercase text-light-primary">
                      03 // Contact
                    </span>
                    <span
                      className="material-symbols-outlined text-title-md text-light-primary"
                      aria-hidden="true"
                    >
                      north_east
                    </span>
                  </header>
                  <p className="font-title text-title-md text-light-on-surface">
                    Email &amp; Socials
                  </p>
                </a>
              </div>
            </div>

            {/* Right Column: Hero Artwork */}
            <div className="lg:col-span-5 hero-slam-4">
              <figure
                id="hero-panel"
                ref={heroPanelRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={tiltTransform ? { transform: tiltTransform } : undefined}
                className="bg-light-surface-container-lowest border-2 border-light-outline rounded-sm p-gutter-md panel-shadow panel-interactive"
              >
                <div className="border-2 border-light-outline overflow-hidden bg-light-surface-container">
                  <ResilientImage
                    src={PORTFOLIO_IMAGES.heroKryptonPunk}
                    alt="Punk-zine and Silver-Age comic illustration featuring a geometric diamond shield and Metropolis skyline"
                    fallbackTitle="Krypton Punk // Vol. 25"
                    className="w-full aspect-[4/3] object-cover transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="pt-gutter-md flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md uppercase text-light-on-surface">
                    KRYPTON PUNK // VOL. 25
                  </span>
                  <span className="px-gutter-sm py-gutter-xs bg-accent text-on-accent border-2 border-light-outline font-label text-label-md uppercase">
                    SHIPPING CODE
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic Zine Marquee Ticker pinned cleanly to bottom of Intro screen */}
      <div
        className="marquee-wrap relative z-10 border-t-2 border-light-outline bg-accent text-on-accent overflow-hidden py-gutter-sm select-none shrink-0"
        aria-hidden="true"
      >
        <div className="marquee-track font-label text-label-md uppercase tracking-wider">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="px-gutter-lg">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
