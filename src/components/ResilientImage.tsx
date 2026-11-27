import React, { useState } from 'react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  hideOnError?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  hideOnError = false,
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (hideOnError) {
      return null;
    }
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Illustration'}
        className={`flex flex-col items-center justify-center bg-light-surface-container text-light-on-surface p-gutter-md text-center ${className}`}
      >
        <span className="material-symbols-outlined text-headline-lg text-light-primary mb-gutter-xs" aria-hidden="true">
          bolt
        </span>
        {fallbackTitle ? (
          <span className="font-headline text-headline-md uppercase tracking-wide">
            {fallbackTitle}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};
