'use client';

import React, { useEffect, useState } from 'react';
import { Check, Copy, Phone, X } from 'lucide-react';
import { BAKERY_CONFIG, type BakeryActionContext } from '@/lib/bakery-config';
import { buildTelHref, getPhoneModalCopy } from '@/lib/bakery-helpers';

interface PhoneActionModalProps {
  action: BakeryActionContext | null;
  onClose: () => void;
}

/**
 * Desktop popup showing the bakery phone number and a copy button.
 * Centralized so online ordering can replace phone ordering in one file.
 */
export function PhoneActionModal({ action, onClose }: PhoneActionModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!action) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [action, onClose]);

  if (!action) return null;

  const { title, subtitle } = getPhoneModalCopy(action.kind, action.itemName);
  const telHref = buildTelHref(BAKERY_CONFIG.phoneHref);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BAKERY_CONFIG.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement('input');
      input.value = BAKERY_CONFIG.phoneDisplay;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/55 backdrop-blur-[2px] p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="phone-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-[28px] bg-white p-7 sm:p-8 shadow-2xl text-navy border-2 border-blush"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close phone dialog"
          className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-blush/70 text-navy hover:bg-blush transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-butter text-navy">
          <Phone className="h-5 w-5" aria-hidden="true" />
        </div>

        <h3 id="phone-modal-title" className="text-2xl sm:text-3xl leading-tight text-cobalt pr-8">
          {title}
        </h3>
        <p className="mt-2 text-sm sm:text-base text-navy-muted leading-relaxed">
          {subtitle}
        </p>

        <div className="mt-6 rounded-2xl bg-blush/65 px-5 py-4 text-center">
          <p className="text-xs font-medium text-navy-muted mb-1">
            {BAKERY_CONFIG.name} · {BAKERY_CONFIG.region}
          </p>
          <p className="font-display text-2xl sm:text-3xl tracking-tight text-navy tabular-nums">
            {BAKERY_CONFIG.phoneDisplay}
          </p>
          <p className="mt-1 text-xs text-navy-muted">{BAKERY_CONFIG.hoursShort}</p>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-cobalt px-5 py-3 text-sm font-semibold text-white hover:bg-cobalt-dark transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-butter" aria-hidden="true" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy number
              </>
            )}
          </button>

          <a
            href={telHref}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-butter px-5 py-3 text-sm font-semibold text-navy hover:bg-butter-soft transition-colors"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call now
          </a>
        </div>
      </div>
    </div>
  );
}
