'use client';

import React, { useEffect, useRef } from 'react';
import { CalendarDays, MapPin, Phone, UtensilsCrossed } from 'lucide-react';
import { BAKERY_CONFIG, type BakeryActionContext } from '@/lib/bakery-config';
import { CroissantMark } from './BakeryShapes';

interface FloatingCroissantButtonProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onTriggerAction: (ctx: BakeryActionContext) => void;
}

/**
 * Bottom-right floating action button with custom croissant icon.
 * Rotates slightly on tap and fans out Order now, Reserve a table, Menu, and Directions.
 * Mutually exclusive with the mobile header toggle menu.
 */
export function FloatingCroissantButton({
  open,
  onToggle,
  onClose,
  onTriggerAction,
}: FloatingCroissantButtonProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5"
    >
      {/* Fanned action buttons */}
      {open && (
        <div
          id="croissant-quick-actions"
          role="menu"
          aria-label="Quick bakery actions"
          className="flex flex-col items-end gap-2 mb-1"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onClose();
              onTriggerAction({ kind: 'order' });
            }}
            className="inline-flex items-center gap-2.5 rounded-full bg-cobalt border-2 border-butter/75 px-4 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-cobalt-dark transition-transform duration-150 hover:-translate-x-0.5 cursor-pointer whitespace-nowrap"
          >
            <span>Order now</span>
            <Phone className="h-4 w-4 text-butter" aria-hidden="true" />
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onClose();
              onTriggerAction({ kind: 'reserve' });
            }}
            className="inline-flex items-center gap-2.5 rounded-full bg-blush px-4 py-2.5 text-sm font-semibold text-navy shadow-lg hover:bg-blush-deep transition-transform duration-150 hover:-translate-x-0.5 cursor-pointer whitespace-nowrap"
          >
            <span>Reserve a table</span>
            <CalendarDays className="h-4 w-4 text-cobalt" aria-hidden="true" />
          </button>

          <a
            href="#menu"
            role="menuitem"
            onClick={onClose}
            className="inline-flex items-center gap-2.5 rounded-full bg-white border-2 border-cobalt/15 px-4 py-2.5 text-sm font-semibold text-navy shadow-lg hover:bg-blush/50 transition-transform duration-150 hover:-translate-x-0.5 whitespace-nowrap"
          >
            <span>Menu</span>
            <UtensilsCrossed className="h-4 w-4 text-cobalt" aria-hidden="true" />
          </a>

          <a
            href={BAKERY_CONFIG.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={onClose}
            className="inline-flex items-center gap-2.5 rounded-full bg-butter px-4 py-2.5 text-sm font-semibold text-navy shadow-lg hover:bg-butter-soft transition-transform duration-150 hover:-translate-x-0.5 whitespace-nowrap"
          >
            <span>Directions</span>
            <MapPin className="h-4 w-4 text-navy" aria-hidden="true" />
          </a>
        </div>
      )}

      {/* Custom croissant FAB */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls="croissant-quick-actions"
        aria-label={open ? 'Close quick actions' : 'Open quick actions'}
        className={`inline-flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-cobalt border-[3px] border-butter shadow-xl hover:bg-cobalt-dark transition-transform duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt ${
          open ? 'rotate-12 scale-105' : 'rotate-0 hover:scale-105'
        }`}
      >
        <CroissantMark className="h-8 w-8 sm:h-9 sm:w-9" />
      </button>
    </div>
  );
}
