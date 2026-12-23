'use client';

import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { BAKERY_CONFIG, NAV_LINKS, type BakeryActionContext } from '@/lib/bakery-config';
import { HandSquiggle, HandStarburst } from './BakeryShapes';

interface SiteFooterProps {
  onTriggerAction: (ctx: BakeryActionContext) => void;
}

/**
 * Section 13: Cobalt footer with a large playful oval call-out.
 */
export function SiteFooter({ onTriggerAction }: SiteFooterProps) {
  return (
    <footer className="relative bg-cobalt text-white pt-16 sm:pt-24 pb-24 sm:pb-12 overflow-hidden">
      {/* Subtle curved top edge transitioning from white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-7 sm:h-10 bg-white"
        style={{ clipPath: 'ellipse(55% 100% at 50% 0%)' }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6">
        {/* Large oval call-out */}
        <div className="relative mx-auto max-w-4xl">
          <HandStarburst className="pointer-events-none absolute -top-5 left-4 sm:left-10 w-12 h-12 sm:w-16 sm:h-16 text-butter z-20" />
          <HandStarburst className="pointer-events-none absolute -bottom-4 right-4 sm:right-12 w-10 h-10 sm:w-12 sm:h-12 text-blush z-20 rotate-12" />

          <div className="relative rounded-[9999px] bg-butter text-navy px-8 py-12 sm:px-16 sm:py-16 text-center shadow-xl border-4 border-white/80">
            <p className="text-xs sm:text-sm font-semibold text-cobalt mb-2">
              {BAKERY_CONFIG.region} · Open {BAKERY_CONFIG.hoursShort}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[56px] leading-[1.05] text-navy max-w-2xl mx-auto">
              Save a warm box for the table.
            </h2>
            <div className="mt-3 flex justify-center">
              <HandSquiggle className="w-28 h-4 text-cobalt" />
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onTriggerAction({ kind: 'order' })}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cobalt px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-cobalt-dark transition-colors cursor-pointer"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Order now
              </button>

              <button
                type="button"
                onClick={() => onTriggerAction({ kind: 'reserve' })}
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-navy hover:bg-blush transition-colors cursor-pointer"
              >
                Reserve a table
              </button>
            </div>
          </div>
        </div>

        {/* Clean footer details & links */}
        <div className="mt-14 pt-10 border-t border-white/15 grid grid-cols-1 md:grid-cols-12 gap-8 text-sm">
          <div className="md:col-span-5">
            <p className="font-display text-3xl text-butter">{BAKERY_CONFIG.name}</p>
            <p className="mt-2.5 text-white/85 max-w-sm leading-relaxed">
              {BAKERY_CONFIG.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-semibold text-butter mb-3">Explore</p>
            <ul className="space-y-2 text-white/90">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-butter underline-offset-4 hover:underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2 text-white/90">
            <p className="font-semibold text-butter mb-3">Bakery Counter</p>
            <p>{BAKERY_CONFIG.address}</p>
            <p className="tabular-nums">{BAKERY_CONFIG.phoneDisplay}</p>
            <p className="text-white/75">{BAKERY_CONFIG.hoursShort}</p>
            <a
              href={BAKERY_CONFIG.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-butter font-semibold hover:underline underline-offset-4"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Get directions
            </a>
          </div>
        </div>

        <p className="mt-10 text-xs text-white/65 text-center sm:text-left">
          © {BAKERY_CONFIG.copyrightYear} {BAKERY_CONFIG.name}. Baked fresh in {BAKERY_CONFIG.city}.
        </p>
      </div>
    </footer>
  );
}
