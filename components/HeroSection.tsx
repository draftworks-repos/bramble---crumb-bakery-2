'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BAKERY_CONFIG, type BakeryActionContext } from '@/lib/bakery-config';
import { HERO_SLIDES } from '@/lib/bakery-data';
import { stepSlideIndex } from '@/lib/bakery-helpers';
import { BakeryPhoto } from './BakeryPhoto';
import { HandSquiggle, HandStarburst } from './BakeryShapes';

interface HeroSectionProps {
  onTriggerAction: (ctx: BakeryActionContext) => void;
}

/**
 * Section 2: Cobalt hero with a brush-edged oval photo slider and very large headline below.
 */
export function HeroSection({ onTriggerAction }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const current = HERO_SLIDES[activeIndex];

  // Gentle auto-advance unless user prefers reduced motion
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => stepSlideIndex(prev, HERO_SLIDES.length, 1));
    }, 5500);

    return () => window.clearInterval(timer);
  }, []);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 40) {
      setActiveIndex((prev) =>
        stepSlideIndex(prev, HERO_SLIDES.length, diff < 0 ? 1 : -1)
      );
    }
  };

  return (
    <section
      id="top"
      className="relative bg-cobalt text-white pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-7 lg:pb-20 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {/* Brush-edged oval photo slider */}
        <div
          className="relative w-full max-w-[560px] lg:max-w-[580px] mx-auto"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Playful hand-drawn accents around the oval */}
          <HandStarburst className="pointer-events-none absolute -top-3 left-1 sm:-top-4 sm:-left-6 w-9 h-9 sm:w-12 sm:h-12 text-butter z-20" />
          <HandStarburst className="pointer-events-none absolute bottom-8 right-1 sm:bottom-10 sm:-right-7 w-7 h-7 sm:w-10 sm:h-10 text-blush z-20 rotate-12" />

          {/* Backing brush offset silhouette in butter yellow for chunky poster depth */}
          <div
            aria-hidden="true"
            className="clip-brush-oval absolute inset-x-3 top-2 bottom-[-8px] sm:inset-x-4 sm:top-2.5 sm:bottom-[-9px] bg-butter opacity-95 -rotate-1"
          />

          {/* Main brush-edged oval viewport */}
          <div className="relative clip-brush-oval aspect-[16/9] w-full bg-blush overflow-hidden">
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                aria-hidden={idx !== activeIndex}
                className={`absolute inset-0 transition-opacity duration-300 ${
                  idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <BakeryPhoto
                  src={slide.image}
                  alt={slide.alt}
                  objectPosition={slide.objectPosition}
                  eager={idx === 0}
                />
              </div>
            ))}
          </div>

          {/* Slider controls */}
          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) => stepSlideIndex(prev, HERO_SLIDES.length, -1))
            }
            aria-label="Previous hero photo"
            className="absolute left-1 sm:-left-5 top-1/2 -translate-y-1/2 z-20 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white text-cobalt shadow-lg hover:bg-butter hover:text-navy transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) => stepSlideIndex(prev, HERO_SLIDES.length, 1))
            }
            aria-label="Next hero photo"
            className="absolute right-1 sm:-right-5 top-1/2 -translate-y-1/2 z-20 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white text-cobalt shadow-lg hover:bg-butter hover:text-navy transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Slide caption & dots */}
        <div className="mt-4 flex flex-col sm:flex-row items-center gap-2.5 text-xs sm:text-sm text-white/90">
          <p className="font-medium">{current.caption}</p>
          <span className="hidden sm:inline text-butter/70" aria-hidden="true">
            ·
          </span>
          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-7 bg-butter'
                    : 'w-2.5 bg-white/45 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Very large playful Calistoga headline below the oval photo slider */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 sm:mt-5 max-w-4xl"
        >
          <h1 className="font-display text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.98] tracking-tight text-white">
            Warm loaves,{' '}
            <span className="relative inline-block text-butter">
              flaky mornings.
              <HandSquiggle className="absolute -bottom-2 left-0 w-full h-3 text-blush" />
            </span>
          </h1>
          <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base text-white/90 leading-relaxed">
            {BAKERY_CONFIG.name} in {BAKERY_CONFIG.region} — slow-fermented sourdough,
            cultured-butter pastries, and celebration cakes pulled warm from our ovens daily.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onTriggerAction({ kind: 'order' })}
              className="inline-flex items-center justify-center rounded-full bg-butter px-7 py-3 text-sm sm:text-base font-semibold text-navy shadow-md hover:bg-butter-soft transition-colors cursor-pointer"
            >
              Order now
            </button>
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-full border-2 border-white/75 px-7 py-3 text-sm sm:text-base font-semibold text-white hover:bg-white hover:text-cobalt transition-colors"
            >
              Explore full menu
            </a>
          </div>
        </motion.div>
      </div>

      {/* Playful scalloped bottom curve divider into white canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 sm:h-11 bg-white"
        style={{
          clipPath:
            'ellipse(55% 100% at 50% 100%)',
        }}
      />
    </section>
  );
}
