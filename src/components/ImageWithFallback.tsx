import { useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackSubtext?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackLabel = 'KAIRO',
  fallbackSubtext,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAEAE4] to-[#DCDCD3] text-[#111315] p-6 text-center ${className}`}
      >
        <span className="font-display text-2xl font-semibold tracking-tight">{fallbackLabel}</span>
        {fallbackSubtext && (
          <span className="mt-1 text-xs text-[#575B62] max-w-[20ch]">{fallbackSubtext}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
