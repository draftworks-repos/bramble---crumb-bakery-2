'use client';

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { REVIEWS } from '@/lib/bakery-data';

/**
 * Section 10: Swipeable review cards with clearly marked placeholders.
 */
export function ReviewsSection() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollByCard = (direction: -1 | 1) => {
    scrollerRef.current?.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  return (
    <section id="reviews" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-cobalt mb-2">
              Guest notes · Sample placeholders ready to replace
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-tight text-navy">
              Words from the neighborhood
            </h2>
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll reviews left"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blush text-cobalt hover:bg-cobalt hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll reviews right"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blush text-cobalt hover:bg-cobalt hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="no-scrollbar flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="snap-start shrink-0 w-[84vw] max-w-[330px] sm:w-[320px] flex flex-col justify-between rounded-[28px] bg-blush p-6 border-2 border-dashed border-cobalt/25"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5 text-cobalt" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-butter text-navy/80"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-cobalt">
                    Placeholder review
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] text-navy leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-navy/10">
                <p className="font-display text-lg text-navy">{review.author}</p>
                <p className="text-xs text-navy-muted mt-0.5">
                  {review.role} · Favorite: {review.favorite}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
