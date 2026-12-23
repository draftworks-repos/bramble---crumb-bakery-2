import React from 'react';
import { CakeSlice, Coffee, Cookie, Croissant, Wheat } from 'lucide-react';
import { BAKERY_CONFIG } from '@/lib/bakery-config';
import { FEATURED_ITEMS } from '@/lib/bakery-data';
import { buildMarqueeLabels } from '@/lib/bakery-helpers';

const ICONS = [Croissant, Wheat, CakeSlice, Coffee, Cookie];

/**
 * Section 1: Slim top marquee strip with small bakery icons.
 * Automatically falls back to item names when topStripOffer is left blank.
 */
export function TopMarquee() {
  const labels = buildMarqueeLabels(
    BAKERY_CONFIG.topStripOffer,
    FEATURED_ITEMS.map((item) => item.name)
  );

  // Double list for seamless infinite CSS scroll
  const track = [...labels, ...labels, ...labels, ...labels];

  return (
    <div
      className="marquee-pause relative w-full overflow-hidden bg-butter text-navy py-2.5 border-b border-navy/10"
      aria-label="Bakery highlights strip"
    >
      <div className="marquee-track flex items-center gap-8">
        {track.map((label, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <span
              key={`${label}-${idx}`}
              aria-hidden={idx >= labels.length}
              className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <Icon className="h-4 w-4 text-cobalt shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
