'use client';

import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { BAKERY_CONFIG, type BakeryActionContext } from '@/lib/bakery-config';
import {
  buildTelHref,
  toggleMenuState,
  type OpenMenuState,
} from '@/lib/bakery-helpers';
import { BakeryShapeDefs } from './BakeryShapes';
import { TopMarquee } from './TopMarquee';
import { SiteHeader } from './SiteHeader';
import { HeroSection } from './HeroSection';
import { BrandStatementSection } from './BrandStatementSection';
import { FeaturedCarousel } from './FeaturedCarousel';
import { BestsellersShowcase } from './BestsellersShowcase';
import { FullMenuSection } from './FullMenuSection';
import { BakingDaySection } from './BakingDaySection';
import { CelebrationCakesSection } from './CelebrationCakesSection';
import { GalleryMarquee } from './GalleryMarquee';
import { ReviewsSection } from './ReviewsSection';
import { FaqAccordion } from './FaqAccordion';
import { VisitSection } from './VisitSection';
import { SiteFooter } from './SiteFooter';
import { FloatingCroissantButton } from './FloatingCroissantButton';
import { PhoneActionModal } from './PhoneActionModal';

/**
 * Interactive shell uniting all 13 bakery sections, mutual menu exclusion,
 * and the single centralized order/reserve handler.
 */
export function BakerySite() {
  const [openMenu, setOpenMenu] = useState<OpenMenuState>('none');
  const [phoneModal, setPhoneModal] = useState<BakeryActionContext | null>(null);

  const handleCloseMenus = useCallback(() => {
    setOpenMenu('none');
  }, []);

  const handleToggleMobileMenu = useCallback(() => {
    setOpenMenu((prev) => toggleMenuState(prev, 'mobile-nav'));
  }, []);

  const handleToggleCroissant = useCallback(() => {
    setOpenMenu((prev) => toggleMenuState(prev, 'croissant'));
  }, []);

  const handleTriggerAction = useCallback((ctx: BakeryActionContext) => {
    // Central entry point: switch BAKERY_CONFIG.orderingMode in lib/bakery-config.ts to swap in online ordering later.
    if (BAKERY_CONFIG.orderingMode === 'online' && BAKERY_CONFIG.onlineOrderUrl) {
      window.location.href = BAKERY_CONFIG.onlineOrderUrl;
      return;
    }

    const isMobileViewport =
      typeof window !== 'undefined' &&
      (window.innerWidth < 768 ||
        window.matchMedia('(pointer: coarse)').matches);

    if (isMobileViewport) {
      window.location.href = buildTelHref(BAKERY_CONFIG.phoneHref);
      return;
    }

    setPhoneModal(ctx);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BakeryShapeDefs />
      <div className="min-h-screen flex flex-col bg-white text-navy overflow-x-clip">
        <TopMarquee />
        <SiteHeader
          mobileMenuOpen={openMenu === 'mobile-nav'}
          onToggleMobileMenu={handleToggleMobileMenu}
          onCloseMobileMenu={handleCloseMenus}
          onTriggerAction={handleTriggerAction}
        />

        <main className="flex-1">
          <HeroSection onTriggerAction={handleTriggerAction} />
          <BrandStatementSection />
          <FeaturedCarousel onTriggerAction={handleTriggerAction} />
          <BestsellersShowcase onTriggerAction={handleTriggerAction} />
          <FullMenuSection onTriggerAction={handleTriggerAction} />
          <BakingDaySection />
          <CelebrationCakesSection onTriggerAction={handleTriggerAction} />
          <GalleryMarquee />
          <ReviewsSection />
          <FaqAccordion />
          <VisitSection onTriggerAction={handleTriggerAction} />
        </main>

        <SiteFooter onTriggerAction={handleTriggerAction} />

        <FloatingCroissantButton
          open={openMenu === 'croissant'}
          onToggle={handleToggleCroissant}
          onClose={handleCloseMenus}
          onTriggerAction={handleTriggerAction}
        />

        <PhoneActionModal
          key={phoneModal ? `${phoneModal.kind}-${phoneModal.itemName ?? ''}` : 'closed'}
          action={phoneModal}
          onClose={() => setPhoneModal(null)}
        />
      </div>
    </MotionConfig>
  );
}
