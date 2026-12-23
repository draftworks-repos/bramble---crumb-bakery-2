'use client';

import React from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { BAKERY_CONFIG, type BakeryActionContext } from '@/lib/bakery-config';
import { BakeryPhoto } from './BakeryPhoto';
import { HandStarburst } from './BakeryShapes';

interface VisitSectionProps {
  onTriggerAction: (ctx: BakeryActionContext) => void;
}

/**
 * Section 12: Visit us with hours, address, "Directions" and "Reserve a table".
 */
export function VisitSection({ onTriggerAction }: VisitSectionProps) {
  return (
    <section id="visit" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-semibold text-cobalt mb-2">
              Find us in {BAKERY_CONFIG.region}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] leading-tight text-navy">
              Visit the bakery
            </h2>
            <p className="mt-3 text-sm sm:text-base text-navy-muted leading-relaxed max-w-lg">
              Follow the smell of browned butter down Hawthorne Boulevard. Pull up a sunny
              window seat for coffee and a warm pastry, or swing by for a loaf to take home.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush text-cobalt">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg text-navy">Address</h3>
                  <p className="text-sm sm:text-base text-navy-muted">
                    {BAKERY_CONFIG.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush text-cobalt">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="w-full max-w-sm">
                  <h3 className="font-display text-lg text-navy mb-1">Hours</h3>
                  <dl className="space-y-1 text-sm text-navy-muted">
                    {BAKERY_CONFIG.hoursList.map((row) => (
                      <div key={row.days} className="flex items-baseline justify-between gap-4">
                        <dt className="font-medium text-navy">{row.days}</dt>
                        <dd className="tabular-nums text-right">{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush text-cobalt">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg text-navy">Phone</h3>
                  <p className="text-sm sm:text-base text-navy-muted tabular-nums">
                    {BAKERY_CONFIG.phoneDisplay}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={BAKERY_CONFIG.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-butter px-6 py-3.5 text-sm sm:text-base font-semibold text-navy hover:bg-butter-soft transition-colors"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Directions
              </a>

              <button
                type="button"
                onClick={() => onTriggerAction({ kind: 'reserve' })}
                className="inline-flex items-center justify-center rounded-full bg-cobalt px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-cobalt-dark transition-colors cursor-pointer"
              >
                Reserve a table
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <HandStarburst className="pointer-events-none absolute -top-4 right-4 sm:right-10 w-11 h-11 text-butter z-20" />
            <div className="relative mx-auto max-w-[440px]">
              <div
                aria-hidden="true"
                className="arch-frame absolute inset-0 translate-x-3 translate-y-3 bg-blush"
              />
              <div className="relative arch-frame aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden border-4 border-white shadow-lg bg-blush">
                <BakeryPhoto
                  src="/images/cake-showcase.jpg"
                  alt="Glass cake domes arranged on a cozy wooden bakery cafe counter"
                  objectPosition="50% 52%"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
