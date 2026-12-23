'use client';

import React from 'react';
import { motion } from 'motion/react';
import { BAKING_DAY_STEPS } from '@/lib/bakery-data';
import { BakeryPhoto } from './BakeryPhoto';
import { HandSquiggle } from './BakeryShapes';

/**
 * Section 7: Simple timeline from early-morning dough lamination to the warm counter.
 */
export function BakingDaySection() {
  return (
    <section id="baking-day" className="bg-blush/65 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold text-cobalt mb-2">
            From dough to counter
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] leading-tight text-navy">
            Our baking day
          </h2>
          <div className="mt-2 flex justify-center">
            <HandSquiggle className="w-24 h-3.5 text-butter" />
          </div>
        </div>

        <div className="relative">
          {/* Desktop timeline line connecting the 4 stations */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[116px] left-[8%] right-[8%] h-0.5 bg-cobalt/25"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {BAKING_DAY_STEPS.map((step, idx) => (
              <motion.article
                key={step.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(idx * 0.06, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 w-44 h-52 sm:w-48 sm:h-56 arch-frame overflow-hidden border-4 border-white shadow-md bg-white">
                  <BakeryPhoto
                    src={step.image}
                    alt={step.alt}
                    objectPosition={step.objectPosition}
                  />
                </div>

                <span className="mt-5 font-display text-lg text-cobalt tabular-nums">
                  {step.time}
                </span>
                <h3 className="mt-1 font-display text-xl text-navy leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-navy-muted leading-relaxed max-w-[260px]">
                  {step.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
