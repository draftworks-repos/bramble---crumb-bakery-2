'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/bakery-data';

/**
 * Section 11: Simple accessible FAQ accordion.
 */
export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="bg-blush/55 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold text-cobalt mb-2">
            Good to know before you visit
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-tight text-navy">
            Frequently asked questions
          </h2>
        </div>

        <div className="divide-y divide-navy/12 rounded-[28px] bg-white px-5 sm:px-8 shadow-sm">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                >
                  <span className="font-display text-lg sm:text-xl text-navy group-hover:text-cobalt transition-colors">
                    {item.question}
                  </span>
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blush text-cobalt transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-butter text-navy' : ''
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  hidden={!isOpen}
                  className="pb-5 pr-8 text-sm sm:text-base text-navy-muted leading-relaxed"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
