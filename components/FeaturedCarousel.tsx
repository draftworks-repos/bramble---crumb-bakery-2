'use client';

import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { BakeryActionContext } from '@/lib/bakery-config';
import { FEATURED_ITEMS } from '@/lib/bakery-data';
import { BakeryPhoto } from './BakeryPhoto';
import { HandStarburst } from './BakeryShapes';

interface FeaturedCarouselProps {
  onTriggerAction: (ctx: BakeryActionContext) => void;
}

/**
 * Section 4: Featured items — swipeable scalloped cards with name, price, and "Order now".
 */
export function FeaturedCarousel({ onTriggerAction }: FeaturedCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (direction: -1 | 1) => {
    const node = scrollerRef.current;
    if (!node) return;
    node.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  return (
    <section id="featured" className="bg-white pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-cobalt mb-2">
              <HandStarburst className="w-4 h-4 text-butter" />
              Fresh off the rack
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-tight text-navy">
              Featured bakes today
            </h2>
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll featured items left"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blush text-cobalt hover:bg-cobalt hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll featured items right"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blush text-cobalt hover:bg-cobalt hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Swipeable horizontal row with snap alignment */}
        <div
          ref={scrollerRef}
          className="no-scrollbar flex gap-5 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {FEATURED_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.36,
                delay: Math.min(idx * 0.05, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group snap-start shrink-0 w-[82vw] max-w-[310px] sm:w-[300px] lg:w-[318px] flex flex-col rounded-[30px] bg-blush p-4 sm:p-5 transition-transform duration-200 hover:-translate-y-1"
            >
              {/* Scalloped stamp-edge photo container */}
              <div className="relative aspect-[4/3] w-full clip-scallop-card bg-white p-1.5 overflow-hidden">
                <div className="w-full h-full clip-scallop-card overflow-hidden">
                  <BakeryPhoto
                    src={item.image}
                    alt={item.alt}
                    objectPosition={item.objectPosition}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl leading-snug text-navy">
                    {item.name}
                  </h3>
                  <span className="font-semibold text-base text-cobalt tabular-nums whitespace-nowrap shrink-0 pt-0.5">
                    {item.price}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-navy-muted leading-relaxed">
                  {item.note}
                </p>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      onTriggerAction({ kind: 'order', itemName: item.name })
                    }
                    className="w-full inline-flex items-center justify-center rounded-full bg-cobalt px-5 py-3 text-sm font-semibold text-white hover:bg-cobalt-dark transition-colors cursor-pointer"
                  >
                    Order now
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
