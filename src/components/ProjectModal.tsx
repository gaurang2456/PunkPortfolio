import React, { useEffect } from 'react';
import { ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-ink/75 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest border-2 border-light-outline rounded-sm panel-shadow flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md bg-accent text-on-accent border-b-2 border-light-outline">
          <div className="flex items-center gap-gutter-sm">
            <span className="px-gutter-sm py-gutter-xs bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline font-label text-label-md uppercase">
              System Dossier
            </span>
            <span className="font-label text-label-md uppercase">{project.kicker}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="inline-flex items-center justify-center w-10 h-10 bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline rounded-sm tag-shadow cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="border-b-2 border-light-outline bg-light-surface-container overflow-hidden">
          <ResilientImage
            src={project.imageUrl}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="w-full aspect-video object-cover"
          />
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
            <h2
              id="project-modal-title"
              className="font-display text-display-md-mobile md:text-display-md uppercase text-light-on-surface"
            >
              {project.title}
            </h2>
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

          <p className="font-body text-body-lg text-light-on-surface-variant">
            {project.description}
          </p>

          <div className="border-t-2 border-light-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-light-primary">
              Architecture Highlights
            </span>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant">
              {project.architectureHighlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-gutter-xs">
                  <span
                    className="material-symbols-outlined text-title-md text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    bolt
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <footer className="pt-gutter-md border-t-2 border-light-outline-variant flex flex-wrap items-center gap-gutter-sm">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm bg-light-primary-container text-light-on-primary-container border-2 border-light-outline rounded-sm btn-shadow font-label text-label-md uppercase"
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
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm bg-light-surface text-light-on-surface border-2 border-light-outline rounded-sm btn-shadow font-label text-label-md uppercase"
            >
              <span>GitHub Repository</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                code
              </span>
            </a>
          </footer>
        </div>
      </div>
    </div>
  );
};
