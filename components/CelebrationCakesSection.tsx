'use client';

import React from 'react';
import { motion } from 'motion/react';
import { CakeSlice, Check } from 'lucide-react';
import type { BakeryActionContext } from '@/lib/bakery-config';
import { BakeryPhoto } from './BakeryPhoto';
import { HandArrowLoop, HandStarburst } from './BakeryShapes';

interface CelebrationCakesSectionProps {
  onTriggerAction: (ctx: BakeryActionContext) => void;
}

const HIGHLIGHTS = [
  'Whole 8" and 10" birthday & celebration cakes (48 hours notice)',
  'Office morning boxes of 12, 24, or 48 laminated pastries',
  'Seasonal fruit, dark chocolate ganache, and lemon sponge menus',
  'Custom handwritten cake message cards included on pickup',
];

/**
 * Section 8: Celebration cakes and bulk orders with "Order now".
 */
export function CelebrationCakesSection({ onTriggerAction }: CelebrationCakesSectionProps) {
  return (
    <section id="cakes" className="bg-white py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Playful layered scalloped photo visual */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <HandStarburst className="pointer-events-none absolute -top-5 -left-3 sm:-left-6 w-12 h-12 text-butter z-20" />
            <HandArrowLoop className="pointer-events-none hidden sm:block absolute -bottom-7 right-8 w-16 h-16 text-cobalt z-20 rotate-12" />

            <div className="relative mx-auto max-w-[480px]">
              {/* Secondary backing scalloped accent mirroring the cake frame */}
              <div
                aria-hidden="true"
                className="clip-scallop-card absolute inset-0 translate-x-3 translate-y-3 bg-butter"
              />
              <div className="relative aspect-[4/3] w-full clip-scallop-card bg-blush p-2 overflow-hidden">
                <div className="w-full h-full clip-scallop-card overflow-hidden">
                  <BakeryPhoto
                    src="/images/chocolate-berry-cake.jpg"
                    alt="Baker placing fresh strawberries and raspberries on a chocolate drip celebration cake"
                    objectPosition="50% 50%"
                  />
                </div>
              </div>

              {/* Small inset pastry tray photo on larger screens */}
              <div className="hidden sm:block absolute -bottom-6 -left-6 w-36 h-28 rounded-[22px] border-4 border-white shadow-xl overflow-hidden bg-blush -rotate-3">
                <BakeryPhoto
                  src="/images/assorted-pastry.jpg"
                  alt="Assorted cake slices and pastries inside the bakery display case"
                  objectPosition="50% 50%"
                />
              </div>
            </div>
          </motion.div>

          {/* Editorial copy & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-cobalt mb-3">
              <CakeSlice className="h-4 w-4" aria-hidden="true" />
              Celebrations &amp; gatherings
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-navy">
              Celebration cakes &amp; bulk pastry boxes
            </h2>
            <p className="mt-4 text-sm sm:text-base text-navy-muted leading-relaxed max-w-xl">
              Birthdays, office mornings, backyard showers, or just Sunday dinner with extra
              slices. Tell us your crowd size and flavor favorites, and we will have your boxes
              packed and ribboned for pickup.
            </p>

            <ul className="mt-6 space-y-3">
              {HIGHLIGHTS.map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm sm:text-base text-navy">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-butter text-navy">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onTriggerAction({ kind: 'order', itemName: 'a celebration cake or bulk box' })
                }
                className="inline-flex items-center justify-center rounded-full bg-cobalt px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-cobalt-dark transition-colors cursor-pointer"
              >
                Order now
              </button>
              <span className="text-xs sm:text-sm text-navy-muted">
                Starting at <strong className="text-navy tabular-nums">$48</strong> per 8&quot; cake
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
