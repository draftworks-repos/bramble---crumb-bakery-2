export type OrderActionKind = 'order' | 'reserve';

export interface BakeryActionContext {
  kind: OrderActionKind;
  itemName?: string;
}

/**
 * Single source of truth for bakery details and order/reserve actions.
 * Edit values here to customize the site for your bakery.
 */
export const BAKERY_CONFIG = {
  name: 'Bramble & Crumb',
  city: 'Portland',
  region: 'Portland, OR',
  tagline: 'Small-batch sourdough, flaky morning pastries & neighborhood coffee.',
  phoneDisplay: '+1 (503) 555-0194',
  phoneHref: '+15035550194',
  address: '418 SE Hawthorne Blvd, Portland, OR 97214',
  hoursShort: 'Tue–Sun · 7:00 AM – 5:00 PM',
  hoursList: [
    { days: 'Tuesday – Friday', time: '7:00 AM – 5:00 PM' },
    { days: 'Saturday – Sunday', time: '7:30 AM – 4:00 PM' },
    { days: 'Monday', time: 'Closed (starter rest day)' },
  ],
  mapLink: 'https://maps.google.com/?q=418+SE+Hawthorne+Blvd+Portland+OR+97214',
  /**
   * Leave blank ('') to automatically display featured bakery item names in the top strip.
   */
  topStripOffer: 'Morning pastry box: pick any 6 pastries before 10 AM and save 15%',
  /**
   * Switch to 'online' and implement onlineOrderUrl later to replace the phone popup.
   */
  orderingMode: 'phone' as 'phone' | 'online',
  onlineOrderUrl: '',
  copyrightYear: 2026,
};

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Featured', href: '#featured' },
  { label: 'Menu', href: '#menu' },
  { label: 'Baking Day', href: '#baking-day' },
  { label: 'Cakes', href: '#cakes' },
  { label: 'Visit Us', href: '#visit' },
];
