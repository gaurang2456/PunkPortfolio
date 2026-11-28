import React, { useEffect, useState } from 'react';
import {
  ARSENAL_CARDS,
  CONTACT_INFO,
  EXPERIENCES,
  PROJECTS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT_INFO.email);
      }
    } catch {
      // Ignore clipboard restrictions
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-ink/75 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        id="printable-resume-dossier"
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest border-2 border-light-outline rounded-sm panel-shadow flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md bg-light-primary-container text-light-on-primary-container border-b-2 border-light-outline">
          <div className="flex items-center gap-gutter-sm">
            <span className="px-gutter-sm py-gutter-xs bg-accent text-on-accent border-2 border-light-outline font-label text-label-md uppercase">
              Issue #2025
            </span>
            <h2 id="resume-modal-title" className="font-headline text-headline-md uppercase">
              Gaurang Kishore — Resume Dossier
            </h2>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-accent text-on-accent border-2 border-light-outline rounded-sm tag-shadow font-label text-label-md uppercase cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                print
              </span>
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume dossier"
              className="inline-flex items-center justify-center w-10 h-10 bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline rounded-sm tag-shadow cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </header>

        <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg bg-light-surface-container-lowest text-light-on-surface">
          {/* Header summary */}
          <div className="border-b-2 border-light-outline pb-gutter-md flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div>
              <h3 className="font-display text-display-md-mobile md:text-display-md uppercase leading-none">
                Gaurang Kishore
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">
                B.Tech Computer Science &amp; Engineering &apos;28 · VIT Bhopal · Open for 2026
                Software Engineering Internships
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-md">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="underline text-light-primary cursor-pointer"
              >
                {copied ? 'Email Copied!' : CONTACT_INFO.email}
              </button>
              <span aria-hidden="true">·</span>
              <span>{CONTACT_INFO.phone}</span>
              <span aria-hidden="true">·</span>
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-light-primary"
              >
                GitHub
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-light-primary"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Open Source Experience */}
          <section className="flex flex-col gap-gutter-md">
            <h4 className="font-headline text-headline-md uppercase text-light-primary border-b-2 border-light-outline-variant pb-gutter-xs">
              Open Source Experience
            </h4>
            <div className="flex flex-col gap-gutter-md">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="flex flex-col gap-gutter-xs">
                  <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">
                      {exp.company} ({exp.cohort}) — {exp.role}{' '}
                      <a
                        href={exp.prUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-light-primary font-label text-label-md"
                      >
                        [{exp.prLabel}]
                      </a>
                    </span>
                    <span className="font-label text-label-md uppercase text-light-secondary">
                      {exp.focus}
                    </span>
                  </div>
                  <ul className="list-disc pl-5 font-body text-body-md text-light-on-surface-variant space-y-1">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Shipped Systems */}
          <section className="flex flex-col gap-gutter-md">
            <h4 className="font-headline text-headline-md uppercase text-light-secondary border-b-2 border-light-outline-variant pb-gutter-xs">
              Selected Projects
            </h4>
            <div className="flex flex-col gap-gutter-md">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="flex flex-col gap-gutter-xs">
                  <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">
                      {proj.title} · {proj.kicker}
                    </span>
                    <span className="font-label text-label-md uppercase text-light-primary">
                      {proj.tags.join(' / ')}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills & Education */}
          <section className="flex flex-col gap-gutter-sm">
            <h4 className="font-headline text-headline-md uppercase text-light-primary border-b-2 border-light-outline-variant pb-gutter-xs">
              Technical Arsenal
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              {ARSENAL_CARDS.map((card) => (
                <div key={card.id} className="font-body text-body-md">
                  <span className="font-title text-title-md text-light-on-surface">
                    {card.title}:{' '}
                  </span>
                  <span className="text-light-on-surface-variant">{card.items}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
