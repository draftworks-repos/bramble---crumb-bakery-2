'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { BakeryActionContext } from '@/lib/bakery-config';
import { BESTSELLER_ITEMS } from '@/lib/bakery-data';
import { BakeryPhoto } from './BakeryPhoto';
import { HandSquiggle } from './BakeryShapes';

interface BestsellersShowcaseProps {
  onTriggerAction: (ctx: BakeryActionContext) => void;
}

/**
 * Section 5: Bestsellers list; tapping any name switches the photo and details beside it.
 */
export function BestsellersShowcase({ onTriggerAction }: BestsellersShowcaseProps) {
  const [selectedId, setSelectedId] = useState(BESTSELLER_ITEMS[0].id);
  const selected =
    BESTSELLER_ITEMS.find((item) => item.id === selectedId) ?? BESTSELLER_ITEMS[0];

  return (
    <section
      id="bestsellers"
      className="bg-blush py-16 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold text-cobalt mb-2">
            Most asked for at the counter
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] leading-tight text-navy">
            Neighborhood bestsellers
          </h2>
          <HandSquiggle className="mt-2 w-28 h-3.5 text-butter" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Interactive list of bestseller names */}
          <div
            role="tablist"
            aria-label="Bestseller items"
            aria-orientation="vertical"
            className="lg:col-span-5 flex flex-col divide-y divide-navy/12 border-y border-navy/12"
          >
            {BESTSELLER_ITEMS.map((item, idx) => {
              const isActive = item.id === selected.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedId(item.id)}
                  className={`group flex items-center justify-between gap-3 py-4 sm:py-5 px-3 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white/80 rounded-2xl border-transparent -mx-2 px-5 shadow-sm'
                      : 'hover:bg-white/40'
                  }`}
                >
                  <div className="flex items-baseline gap-2.5 min-w-0">
                    <span className="text-xs font-semibold text-cobalt tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-display text-lg sm:text-[21px] leading-snug transition-colors ${
                        isActive ? 'text-cobalt' : 'text-navy group-hover:text-cobalt'
                      }`}
                    >
                      {item.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-sm font-semibold text-navy tabular-nums">
                      {item.price}
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform ${
                        isActive
                          ? 'text-cobalt translate-x-0.5 -translate-y-0.5'
                          : 'text-navy/40 group-hover:text-cobalt'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Arched photo & details beside the list */}
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            role="tabpanel"
            aria-label={selected.name}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center bg-white rounded-[32px] p-5 sm:p-7 shadow-sm"
          >
            <div className="sm:col-span-6">
              <div className="relative arch-frame aspect-[4/5] w-full max-w-[300px] mx-auto overflow-hidden bg-blush">
                <BakeryPhoto
                  src={selected.image}
                  alt={selected.alt}
                  objectPosition={selected.objectPosition}
                />
              </div>
            </div>

            <div className="sm:col-span-6 flex flex-col items-start">
              <p className="text-xs font-semibold text-cobalt">
                {selected.category} · {selected.tag}
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl leading-tight text-navy">
                {selected.name}
              </h3>
              <p className="mt-1 font-display text-2xl text-cobalt tabular-nums">
                {selected.price}
              </p>
              <p className="mt-4 text-sm sm:text-base text-navy-muted leading-relaxed">
                {selected.description}
              </p>
              <p className="mt-4 text-xs sm:text-sm font-medium text-navy/80">
                {selected.servedNote}
              </p>

              <button
                type="button"
                onClick={() =>
                  onTriggerAction({ kind: 'order', itemName: selected.name })
                }
                className="mt-6 inline-flex items-center justify-center rounded-full bg-cobalt px-6 py-3 text-sm font-semibold text-white hover:bg-cobalt-dark transition-colors cursor-pointer"
              >
                Order now
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
