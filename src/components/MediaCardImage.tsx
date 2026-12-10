import React, { useState } from 'react';
import { ImageOff, WifiOff } from 'lucide-react';

interface MediaCardImageProps {
  src?: string;
  alt: string;
  titleFallback: string;
  lowDataMode?: boolean;
  className?: string;
}

export const MediaCardImage: React.FC<MediaCardImageProps> = ({
  src,
  alt,
  titleFallback,
  lowDataMode = false,
  className = 'h-48 w-full',
}) => {
  const [hasError, setHasError] = useState(false);

  if (lowDataMode) {
    return (
      <div
        className={`flex flex-col justify-between bg-neutral-100 dark:bg-neutral-800/80 p-5 border-b border-neutral-200 dark:border-neutral-800 ${className}`}
      >
        <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
          <WifiOff className="h-3.5 w-3.5 text-[#D91E2A]" aria-hidden="true" />
          <span>Low-Data Mode Active</span>
        </div>
        <p className="font-display text-base font-semibold text-neutral-900 dark:text-neutral-100 line-clamp-2">
          {titleFallback}
        </p>
      </div>
    );
  }

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-red-50 via-white to-neutral-100 dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-800 p-4 text-center ${className}`}
      >
        <ImageOff className="h-5 w-5 text-[#D91E2A]" aria-hidden="true" />
        <span className="text-xs font-medium text-neutral-600 dark:text-neutral-300 line-clamp-2 max-w-[22ch]">
          {titleFallback}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
};
