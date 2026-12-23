'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import type { BakeryActionContext } from '@/lib/bakery-config';
import { MENU_CATEGORIES, type MenuCategory } from '@/lib/bakery-data';
import { getMenuItemsByCategory } from '@/lib/bakery-helpers';
import { BakeryPhoto } from './BakeryPhoto';

interface FullMenuSectionProps {
  onTriggerAction: (ctx: BakeryActionContext) => void;
}

/**
 * Section 6: Full menu with interactive tabs for Breads, Pastries, Cakes, Savory, and Drinks.
 */
export function FullMenuSection({ onTriggerAction }: FullMenuSectionProps) {
  const [activeTab, setActiveTab] = useState<MenuCategory>('Breads');
  const items = getMenuItemsByCategory(activeTab);

  return (
    <section id="menu" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-cobalt mb-2">
              Counter &amp; cafe menu
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] leading-tight text-navy">
              Everything we bake
            </h2>
          </div>

          {/* Interactive category tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 md:mx-0 md:px-0"
          >
            {MENU_CATEGORIES.map((category) => {
              const active = category === activeTab;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(category)}
                  className={`whitespace-nowrap shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-cobalt text-white shadow-sm'
                      : 'bg-blush/70 text-navy hover:bg-blush'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category items grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          role="tabpanel"
          aria-label={`${activeTab} menu`}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6"
        >
          {items.map((item) => (
            <article
              key={item.id}
              className="flex items-start gap-4 sm:gap-5 pb-6 border-b border-blush-deep/80"
            >
              <div className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-[22px] overflow-hidden bg-blush">
                <BakeryPhoto
                  src={item.image}
                  alt={item.alt}
                  objectPosition={item.objectPosition}
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg sm:text-xl text-navy leading-snug">
                    {item.name}
                  </h3>
                  <span className="font-semibold text-base text-cobalt tabular-nums whitespace-nowrap shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="mt-1 text-sm text-navy-muted leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-navy/70">{item.detail}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onTriggerAction({ kind: 'order', itemName: item.name })
                    }
                    className="text-xs font-semibold text-cobalt hover:text-cobalt-dark underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    Order now
                  </button>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
