'use client';

import React from 'react';
import { motion } from 'motion/react';
import { HandSquiggle } from './BakeryShapes';

/**
 * Section 3: Short, memorable brand statement on crisp white background.
 */
export function BrandStatementSection() {
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-4xl px-4 sm:px-6 text-center"
      >
        <p className="text-xs sm:text-sm font-semibold text-cobalt tracking-wide mb-4">
          Neighborhood bakery &amp; cafe · Stone-milled grain · Cultured butter
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.14] text-navy">
          Baked before sunrise using{' '}
          <span className="relative inline-block">
            <span className="relative z-10 px-1">real butter</span>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-1 h-3.5 sm:h-4 rounded-sm bg-butter -z-0"
            />
          </span>
          , wild sourdough starters, and the kind of patience you taste in every crisp crust.
        </h2>
        <div className="mt-6 flex justify-center">
          <HandSquiggle className="w-28 h-4 text-blush-deep" />
        </div>
        <p className="mt-4 mx-auto max-w-2xl text-sm sm:text-base text-navy-muted leading-relaxed">
          No shortcuts, no overnight shipping—just honest loaves, flaky trays, and bright espresso
          shared right across the Hawthorne counter.
        </p>
      </motion.div>
    </section>
  );
}
