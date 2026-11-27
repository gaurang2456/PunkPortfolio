import React, { useState } from 'react';
import { CONTACT_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSlideIndex: number;
  activeSubTarget: 'arsenal' | 'contact' | null;
  scrollProgress: number;
  onNavigate: (targetId: string) => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { id: 'projects', label: 'Projects', slideIndex: 1, tone: 'primary' as const },
  { id: 'experience', label: 'Experience', slideIndex: 2, tone: 'primary' as const },
  { id: 'arsenal', label: 'Skills', slideIndex: 3, tone: 'primary' as const },
  { id: 'contact', label: 'Contact', slideIndex: 3, tone: 'secondary' as const },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSlideIndex,
  activeSubTarget,
  scrollProgress,
  onNavigate,
  onOpenResume,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT_INFO.email);
      }
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const isNavItemActive = (id: string, slideIndex: number) => {
    if (activeSlideIndex !== slideIndex) return false;
    if (slideIndex === 3) {
      if (activeSubTarget === 'arsenal') return id === 'arsenal';
      return id === 'contact';
    }
    return true;
  };

  const progressScale = Math.min(1, Math.max(0.25, 0.25 + scrollProgress * 0.75));

  return (
    <header className="shrink-0 relative z-40 bg-light-surface-container-lowest border-b-2 border-light-outline">
      <div className="max-w-7xl mx-auto px-4 md:px-page-margin py-2 md:py-3 flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-4 gap-y-1.5">
        <a
          href="#intro"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('intro');
          }}
          className="flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
        >
          <span className="inline-flex items-center justify-center px-2 py-0.5 md:px-gutter-sm md:py-gutter-xs bg-light-primary-container text-light-on-primary-container border-2 border-light-outline rounded-sm tag-shadow font-headline text-[22px] md:text-headline-md leading-none uppercase">
            GK
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-[22px] md:text-headline-md uppercase leading-none text-light-on-surface whitespace-nowrap">
              The Daily Bugle // GK
            </span>
            <span className="hidden sm:block font-label text-label-md uppercase text-light-secondary whitespace-nowrap">
              Issue #2025 // Software Engineer
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary"
          className="order-3 lg:order-2 w-full lg:w-auto flex items-center justify-between sm:justify-start gap-3 md:gap-gutter-lg pt-1 lg:pt-0 border-t border-light-outline-variant/60 lg:border-t-0"
        >
          {NAV_LINKS.map((item) => {
            const active = isNavItemActive(item.id, item.slideIndex);
            const activeTextClass =
              item.tone === 'secondary' ? 'text-light-secondary' : 'text-light-primary';
            const hoverTextClass =
              item.tone === 'secondary' ? 'hover:text-light-secondary' : 'hover:text-light-primary';

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`relative py-0.5 md:py-1 font-label text-[12px] md:text-label-lg uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                  active ? activeTextClass : `text-light-on-surface ${hoverTextClass}`
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[3px] origin-left transition-transform duration-state-change ${
                    item.tone === 'secondary' ? 'bg-light-secondary' : 'bg-light-primary'
                  } ${active ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </a>
            );
          })}
        </nav>

        <div className="order-2 lg:order-3 flex items-center gap-1.5 md:gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center justify-center gap-1 md:gap-gutter-xs px-2.5 py-1.5 md:px-gutter-md md:py-gutter-sm bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline rounded-sm btn-shadow cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[15px] md:text-title-md" aria-hidden="true">
              description
            </span>
            <span className="font-label text-[11px] md:text-label-md uppercase">Resume</span>
          </button>
          <button
            id="nav-copy-email"
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy Email"
            className="inline-flex items-center justify-center gap-1 md:gap-gutter-sm px-2.5 py-1.5 md:px-gutter-md md:py-gutter-sm bg-accent text-on-accent border-2 border-light-outline rounded-sm btn-shadow cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[15px] md:text-title-md" aria-hidden="true">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span className="font-label text-[11px] md:text-label-md uppercase">
              {copied ? 'COPIED!' : (
                <>
                  <span className="hidden sm:inline">Copy Email</span>
                  <span className="sm:hidden">Email</span>
                </>
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Synchronized Issue Progress Bar */}
      <div
        aria-hidden="true"
        className="w-full h-[3px] bg-light-surface-container overflow-hidden"
      >
        <div
          className="h-full bg-accent origin-left transition-transform duration-state-change ease-out"
          style={{ transform: `scaleX(${progressScale.toFixed(4)})` }}
        />
      </div>
    </header>
  );
};
