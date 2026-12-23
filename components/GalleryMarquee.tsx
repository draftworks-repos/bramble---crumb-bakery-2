import React from 'react';
import { GALLERY_PHOTOS } from '@/lib/bakery-data';
import { BakeryPhoto } from './BakeryPhoto';

/**
 * Section 9: Infinite marquee gallery in mixed scalloped and arched photo shapes.
 */
export function GalleryMarquee() {
  const track = [...GALLERY_PHOTOS, ...GALLERY_PHOTOS];

  return (
    <section
      id="gallery"
      className="bg-blush/50 py-14 sm:py-20 overflow-hidden"
      aria-label="Bakery photo gallery"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs sm:text-sm font-semibold text-cobalt mb-1">
            Straight from the counter
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-navy">
            A peek inside the ovens
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-navy-muted">
          Hover or tap to pause the scroll
        </p>
      </div>

      <div className="marquee-pause relative w-full overflow-hidden py-3">
        <div className="marquee-track-slow flex items-end gap-5 sm:gap-7">
          {track.map((photo, idx) => {
            const isArch = photo.shape === 'arch';
            return (
              <figure
                key={`${photo.id}-${idx}`}
                aria-hidden={idx >= GALLERY_PHOTOS.length}
                className="shrink-0 flex flex-col items-center gap-2.5"
              >
                <div
                  className={
                    isArch
                      ? 'arch-frame w-44 h-56 sm:w-52 sm:h-64 overflow-hidden bg-white shadow-sm'
                      : 'clip-scallop-gallery w-44 h-44 sm:w-52 sm:h-52 overflow-hidden bg-white shadow-sm'
                  }
                >
                  <BakeryPhoto
                    src={photo.image}
                    alt={photo.alt}
                    objectPosition={photo.objectPosition}
                  />
                </div>
                <figcaption className="text-xs font-medium text-navy/80">
                  {photo.label}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
