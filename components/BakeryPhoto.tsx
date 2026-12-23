'use client';

import React, { useState } from 'react';
import { Croissant } from 'lucide-react';

interface BakeryPhotoProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  eager?: boolean;
}

/**
 * Resilient bakery photography wrapper with object-fit: cover,
 * lazy loading by default, and a warm blush fallback surface.
 */
export function BakeryPhoto({
  src,
  alt,
  className = '',
  objectPosition = '50% 50%',
  eager = false,
}: BakeryPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-blush text-cobalt p-4 text-center ${className}`}
      >
        <Croissant className="w-8 h-8 mb-2 opacity-80" aria-hidden="true" />
        <span className="text-xs font-medium text-navy/80 leading-snug">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
