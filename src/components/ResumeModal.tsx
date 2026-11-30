import React, { useEffect } from 'react';

const RESUME_PDF_URL = '/Gaurang_Kishore_Resume.pdf';
const RESUME_DOWNLOAD_NAME = 'Gaurang_Kishore_Resume.pdf';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-ink/75 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[90vh] bg-light-surface-container-lowest border-2 border-light-outline rounded-sm panel-shadow flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="shrink-0 flex flex-wrap items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md bg-light-primary-container text-light-on-primary-container border-b-2 border-light-outline">
          <div className="flex items-center gap-gutter-sm">
            <span className="px-gutter-sm py-gutter-xs bg-accent text-on-accent border-2 border-light-outline font-label text-label-md uppercase">
              Issue #2025
            </span>
            <h2 id="resume-modal-title" className="font-headline text-headline-md uppercase">
              Gaurang Kishore — Resume Dossier
            </h2>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <a
              href={RESUME_PDF_URL}
              download={RESUME_DOWNLOAD_NAME}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-accent text-on-accent border-2 border-light-outline rounded-sm tag-shadow font-label text-label-md uppercase"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                download
              </span>
              <span>Download PDF</span>
            </a>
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

        <div className="flex-1 min-h-0 bg-light-surface-container flex flex-col">
          <object
            data={`${RESUME_PDF_URL}#view=FitH`}
            type="application/pdf"
            aria-label="Gaurang Kishore Resume PDF"
            className="w-full h-full flex-1"
          >
            <div className="h-full flex flex-col items-center justify-center gap-gutter-md p-gutter-xl text-center bg-light-surface-container-lowest text-light-on-surface">
              <span className="material-symbols-outlined text-display-md text-light-primary" aria-hidden="true">
                description
              </span>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-md">
                Inline PDF preview is unavailable in this browser. You can download or open the
                resume PDF directly below.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
                <a
                  href={RESUME_PDF_URL}
                  download={RESUME_DOWNLOAD_NAME}
                  className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm bg-accent text-on-accent border-2 border-light-outline rounded-sm btn-shadow font-label text-label-md uppercase"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    download
                  </span>
                  <span>Download Resume PDF</span>
                </a>
                <a
                  href={RESUME_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm bg-light-surface text-light-on-surface border-2 border-light-outline rounded-sm btn-shadow font-label text-label-md uppercase"
                >
                  <span>Open in New Tab</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    north_east
                  </span>
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
};
