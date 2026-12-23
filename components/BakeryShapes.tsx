'use client';

import React from 'react';

/**
 * Shared SVG clipPath definitions for the playful brush-edged oval hero
 * and scalloped card/gallery frames. Purely geometric masks (no UI icon replacement).
 */
export function BakeryShapeDefs() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      className="absolute pointer-events-none"
    >
      <defs>
        {/* Expressive brush-edged oval for the hero photo slider */}
        <clipPath id="brush-oval-clip" clipPathUnits="objectBoundingBox">
          <path d="M0.50,0.03 C0.63,0.015 0.77,0.065 0.87,0.16 C0.96,0.25 0.99,0.39 0.985,0.52 C0.98,0.66 0.92,0.80 0.81,0.89 C0.70,0.97 0.54,0.99 0.39,0.97 C0.24,0.95 0.11,0.86 0.05,0.72 C-0.01,0.58 0.01,0.40 0.09,0.26 C0.18,0.12 0.34,0.045 0.50,0.03 Z" />
        </clipPath>

        {/* Soft scalloped rounded frame for gallery photos */}
        <clipPath id="scallop-gallery-clip" clipPathUnits="objectBoundingBox">
          <path d="M0.50,0.02 C0.56,0.02 0.60,0.05 0.65,0.06 C0.70,0.07 0.76,0.05 0.81,0.09 C0.85,0.13 0.85,0.19 0.88,0.24 C0.91,0.29 0.97,0.33 0.98,0.39 C0.99,0.45 0.96,0.50 0.96,0.55 C0.96,0.61 0.99,0.67 0.97,0.73 C0.95,0.79 0.89,0.82 0.86,0.86 C0.82,0.91 0.80,0.96 0.74,0.97 C0.68,0.99 0.63,0.95 0.57,0.96 C0.52,0.97 0.48,0.99 0.42,0.98 C0.36,0.97 0.32,0.93 0.27,0.92 C0.21,0.91 0.15,0.93 0.11,0.88 C0.07,0.83 0.08,0.76 0.05,0.70 C0.02,0.64 0.01,0.58 0.02,0.52 C0.03,0.46 0.06,0.41 0.06,0.35 C0.05,0.29 0.03,0.22 0.07,0.16 C0.11,0.10 0.18,0.10 0.24,0.08 C0.29,0.06 0.34,0.02 0.40,0.02 C0.44,0.02 0.47,0.02 0.50,0.02 Z" />
        </clipPath>

        {/* Scalloped stamp edge for featured card photos */}
        <clipPath id="scallop-card-clip" clipPathUnits="objectBoundingBox">
          <path d="M0.10,0.04 Q0.16,0.00 0.22,0.04 Q0.28,0.00 0.34,0.04 Q0.40,0.00 0.46,0.04 Q0.52,0.00 0.58,0.04 Q0.64,0.00 0.70,0.04 Q0.76,0.00 0.82,0.04 Q0.88,0.00 0.94,0.05 Q0.99,0.11 0.96,0.18 Q1.00,0.26 0.96,0.34 Q1.00,0.42 0.96,0.50 Q1.00,0.58 0.96,0.66 Q1.00,0.74 0.96,0.82 Q0.99,0.90 0.93,0.95 Q0.86,0.99 0.79,0.96 Q0.72,1.00 0.65,0.96 Q0.58,1.00 0.51,0.96 Q0.44,1.00 0.37,0.96 Q0.30,1.00 0.23,0.96 Q0.16,1.00 0.09,0.95 Q0.02,0.90 0.04,0.82 Q0.00,0.74 0.04,0.66 Q0.00,0.58 0.04,0.50 Q0.00,0.42 0.04,0.34 Q0.00,0.26 0.04,0.18 Q0.01,0.11 0.06,0.05 Q0.08,0.03 0.10,0.04 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/**
 * Playful hand-drawn ink starburst accent.
 */
export function HandStarburst({
  className = 'w-10 h-10 text-butter',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M32 6L34.5 23.5L51 14L39.5 28L58 32L39.5 36L50 51L34.5 40.5L32 58L29.5 40.5L14 50L24.5 36L6 32L24.5 28L13 13L29.5 23.5L32 6Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Playful hand-drawn wavy underline stroke.
 */
export function HandSquiggle({
  className = 'w-28 h-4 text-butter',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 140 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 11C18 3 32 15 48 8C64 1 78 15 95 9C111 3 123 13 136 7"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Hand-drawn curved ink arrow flourish for editorial callouts.
 */
export function HandArrowLoop({
  className = 'w-14 h-14 text-butter',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 16C26 12 42 22 44 38C45 48 40 56 30 56C22 56 18 49 23 43C28 37 46 39 58 50"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M49 52L60 51L57 40"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Custom chunky croissant icon requested exclusively for the bottom-right floating action button.
 */
export function CroissantMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" fill="none" aria-hidden="true" className={className}>
      {/* Main crescent body */}
      <path
        d="M9 36C4 28 7 15 17 9C24 5 40 5 47 9C57 15 60 28 55 36C52 40 46 39 43 34C40 28 37 25 32 25C27 25 24 28 21 34C18 39 12 40 9 36Z"
        fill="#FFD86E"
        stroke="#1C2420"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Flaky layered creases */}
      <path
        d="M22 7C21 15 22 23 26 27"
        stroke="#1C2420"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M42 7C43 15 42 23 38 27"
        stroke="#1C2420"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M12 16C16 20 18 26 19 32"
        stroke="#1C2420"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M52 16C48 20 46 26 45 32"
        stroke="#1C2420"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
