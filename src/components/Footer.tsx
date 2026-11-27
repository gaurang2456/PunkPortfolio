import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface border-t-2 border-light-outline">
      <div className="max-w-7xl mx-auto px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-md uppercase">
          GAURANG KISHORE // KRYPTON PUNK EDITION 2025
        </span>
        <span className="font-label text-label-md uppercase text-accent">
          BUILT WITH STEEL &amp; INK
        </span>
      </div>
    </footer>
  );
};
