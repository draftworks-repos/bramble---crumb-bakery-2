import { MENU_ITEMS, type MenuCategory, type MenuItem } from './bakery-data';
import type { OrderActionKind } from './bakery-config';

/**
 * Builds the top marquee strip labels.
 * Shows the custom offer when provided; otherwise falls back to item names.
 */
export function buildMarqueeLabels(
  offer: string,
  fallbackItems: string[]
): string[] {
  const trimmed = offer.trim();
  if (trimmed.length > 0) {
    return [trimmed, 'Baked fresh every morning', trimmed, 'Call ahead to reserve'];
  }
  const cleaned = fallbackItems.map((name) => name.trim()).filter(Boolean);
  return cleaned.length > 0 ? cleaned : ['Fresh sourdough', 'Warm pastries', 'Celebration cakes'];
}

/**
 * Filters menu items by category tab.
 */
export function getMenuItemsByCategory(
  category: MenuCategory,
  items: MenuItem[] = MENU_ITEMS
): MenuItem[] {
  return items.filter((item) => item.category === category);
}

/**
 * Builds a safe tel: URI from any display or raw phone string.
 */
export function buildTelHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '');
  return `tel:${digits}`;
}

/**
 * Produces contextual headline and subtitle for the desktop phone call popup.
 */
export function getPhoneModalCopy(kind: OrderActionKind, itemName?: string): {
  title: string;
  subtitle: string;
} {
  if (kind === 'reserve') {
    return {
      title: 'Reserve a table',
      subtitle: 'Give us a quick ring and we will save a cozy corner for your group.',
    };
  }
  if (itemName && itemName.trim().length > 0) {
    return {
      title: `Order ${itemName.trim()}`,
      subtitle: 'Call the counter to set aside your bake for easy pickup today.',
    };
  }
  return {
    title: 'Order by phone',
    subtitle: 'Call the bakery counter to reserve loaves, pastry boxes, or whole cakes.',
  };
}

/**
 * Returns the next or previous slide index with wrap-around.
 */
export function stepSlideIndex(current: number, total: number, delta: number): number {
  if (total <= 0) return 0;
  return (current + delta + total) % total;
}

/**
 * Resolves mutual exclusion between the mobile toggle menu and floating croissant menu.
 */
export type OpenMenuState = 'none' | 'mobile-nav' | 'croissant';

export function toggleMenuState(current: OpenMenuState, target: 'mobile-nav' | 'croissant'): OpenMenuState {
  return current === target ? 'none' : target;
}
