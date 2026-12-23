'use client';

import React, { useEffect, useRef } from 'react';
import { MapPin, Menu, Phone, X } from 'lucide-react';
import { BAKERY_CONFIG, NAV_LINKS, type BakeryActionContext } from '@/lib/bakery-config';

interface SiteHeaderProps {
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onTriggerAction: (ctx: BakeryActionContext) => void;
}

/**
 * Clean 3-zone header on desktop (wordmark — nav links — Order now).
 * On mobile, opens a small floating panel right under the header (not full screen).
 */
export function SiteHeader({
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
  onTriggerAction,
}: SiteHeaderProps) {
  const wrapperRef = useRef<HTMLElement | null>(null);

  // Close floating toggle panel on outside tap or Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleOutside = (event: MouseEvent | TouchEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        onCloseMobileMenu();
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseMobileMenu();
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileMenuOpen, onCloseMobileMenu]);

  return (
    <header
      ref={wrapperRef}
      className="sticky top-0 z-40 w-full bg-cobalt text-white border-b border-white/15"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark (single line) */}
        <a
          href="#top"
          onClick={onCloseMobileMenu}
          className="font-display text-2xl sm:text-[26px] tracking-tight text-butter whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-butter"
        >
          {BAKERY_CONFIG.name}
        </a>

        {/* Zone 2: Desktop single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-white/95"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-butter underline-offset-4 hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-butter"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary desktop action / Mobile toggle button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onTriggerAction({ kind: 'order' })}
            className="hidden md:inline-flex items-center justify-center rounded-full bg-butter px-5 py-2.5 text-sm font-semibold text-navy hover:bg-butter-soft transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Order now
          </button>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-floating-menu"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-butter text-navy hover:bg-butter-soft transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Small floating mobile toggle panel under the header (not full-screen) */}
      {mobileMenuOpen && (
        <div
          id="mobile-floating-menu"
          role="dialog"
          aria-label="Mobile menu"
          className="md:hidden absolute right-4 top-[calc(100%+0.5rem)] w-[min(19rem,calc(100vw-2rem))] rounded-3xl bg-white p-5 text-navy shadow-2xl border-2 border-blush origin-top-right transition-all duration-200"
        >
          <nav aria-label="Mobile page links" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onCloseMobileMenu}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-navy hover:bg-blush transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="my-3 h-px bg-blush" />

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                onCloseMobileMenu();
                onTriggerAction({ kind: 'order' });
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-cobalt px-4 py-2.5 text-sm font-semibold text-white hover:bg-cobalt-dark transition-colors cursor-pointer"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Order now
            </button>

            <button
              type="button"
              onClick={() => {
                onCloseMobileMenu();
                onTriggerAction({ kind: 'reserve' });
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-blush px-4 py-2.5 text-sm font-semibold text-navy hover:bg-blush-deep transition-colors cursor-pointer"
            >
              Reserve a table
            </button>

            <a
              href={BAKERY_CONFIG.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onCloseMobileMenu}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-butter px-4 py-2.5 text-sm font-semibold text-navy hover:bg-butter-soft transition-colors"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Directions
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
