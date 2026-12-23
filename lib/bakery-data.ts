export type MenuCategory = 'Breads' | 'Pastries' | 'Cakes' | 'Savory' | 'Drinks';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Breads',
  'Pastries',
  'Cakes',
  'Savory',
  'Drinks',
];

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export interface FeaturedItem {
  id: string;
  name: string;
  price: string;
  note: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export interface BestsellerItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: string;
  tag: string;
  description: string;
  servedNote: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: string;
  description: string;
  detail: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export interface TimelineStep {
  id: string;
  time: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export interface GalleryPhoto {
  id: string;
  image: string;
  alt: string;
  label: string;
  shape: 'arch' | 'scallop';
  objectPosition?: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
  favorite: string;
  isPlaceholder: true;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-croissant',
    image: '/images/croissant-rack.jpg',
    alt: 'Two golden flaky butter croissants served on a vintage silver tray',
    caption: 'Cultured butter croissants, laminated every dawn',
    objectPosition: '50% 50%',
  },
  {
    id: 'slide-sourdough',
    image: '/images/sourdough-board.jpg',
    alt: 'Freshly scored country sourdough loaf resting on a wooden cutting board',
    caption: '36-hour naturally leavened country sourdough',
    objectPosition: '50% 50%',
  },
  {
    id: 'slide-cake',
    image: '/images/chocolate-berry-cake.jpg',
    alt: 'Baker arranging fresh strawberries and raspberries on a chocolate drip celebration cake',
    caption: 'Whole celebration cakes topped with seasonal berries',
    objectPosition: '50% 52%',
  },
  {
    id: 'slide-counter',
    image: '/images/pastry-case.jpg',
    alt: 'Sunlit curved glass cafe pastry case filled with croissants and baked goods',
    caption: 'Warm mornings behind the counter in Portland',
    objectPosition: '50% 62%',
  },
];

export const FEATURED_ITEMS: FeaturedItem[] = [
  {
    id: 'feat-sourdough',
    name: 'Country Sourdough Boule',
    price: '$9.50',
    note: 'Crisp blistered crust, tender open crumb',
    image: '/images/sourdough-board.jpg',
    alt: 'Round country sourdough bread loaf on a wooden cutting board with bread knife',
    objectPosition: '50% 48%',
  },
  {
    id: 'feat-croissant',
    name: 'Butter Croissant',
    price: '$4.75',
    note: '27 honeycomb layers of cultured butter',
    image: '/images/croissant-rack.jpg',
    alt: 'Flaky golden butter croissants arranged on a metal tray',
    objectPosition: '50% 50%',
  },
  {
    id: 'feat-pain-choco',
    name: 'Pain au Chocolat',
    price: '$5.25',
    note: 'Twin batons of 70% dark chocolate',
    image: '/images/pain-au-chocolat.jpg',
    alt: 'Single flaky pain au chocolat resting on a white rimmed plate',
    objectPosition: '50% 50%',
  },
  {
    id: 'feat-cinnamon',
    name: 'Cinnamon Scroll Tray',
    price: '$5.50',
    note: 'Swirled brioche with brown butter glaze',
    image: '/images/cinnamon-roll.jpg',
    alt: 'Freshly baked glazed cinnamon rolls on crumpled parchment paper',
    objectPosition: '50% 50%',
  },
  {
    id: 'feat-lemon',
    name: 'Lemon Drizzle Cakes',
    price: '$6.25',
    note: 'Bright citrus sponge with mint & zest',
    image: '/images/lemon-tart.jpg',
    alt: 'Four mini golden lemon cakes garnished with lemon slices and mint',
    objectPosition: '50% 50%',
  },
  {
    id: 'feat-berry',
    name: 'Berry Crumble Slice',
    price: '$6.50',
    note: 'Blackberries, raspberries & whipped cream',
    image: '/images/berry-cake.jpg',
    alt: 'Slice of berry crumble cake topped with fresh berries and cream on a cafe table',
    objectPosition: '50% 45%',
  },
];

export const BESTSELLER_ITEMS: BestsellerItem[] = [
  {
    id: 'best-croissant',
    name: 'Cultured Butter Croissant',
    category: 'Pastries',
    price: '$4.75',
    tag: 'Morning favorite',
    description:
      'Three days in the making with European-style cultured butter and slow cold fermentation for a shatteringly crisp shell and delicate honeycombed center.',
    servedNote: 'Warm from the deck oven at 7:00 AM & 9:30 AM',
    image: '/images/croissant-display.jpg',
    alt: 'Golden flaky butter croissants stacked in a neighborhood bakery',
    objectPosition: '50% 50%',
  },
  {
    id: 'best-sourdough',
    name: 'House Country Sourdough',
    category: 'Breads',
    price: '$9.50',
    tag: 'Daily staple',
    description:
      'Built on our 11-year-old rye and wheat starter, stone-milled Pacific Northwest flour, and sea salt. Deeply caramelized crust built for thick toast.',
    servedNote: 'Out of the oven by 8:00 AM; sliced on request',
    image: '/images/sourdough-board.jpg',
    alt: 'Scored country sourdough loaf on a wooden cutting board',
    objectPosition: '50% 50%',
  },
  {
    id: 'best-focaccia',
    name: 'Rosemary & Tomato Focaccia',
    category: 'Savory',
    price: '$7.25',
    tag: 'Lunch rush pick',
    description:
      'High-hydration olive oil dough dimpled generously with blistered cherry tomatoes, garden rosemary sprigs, and crunchy flaky sea salt.',
    servedNote: 'Fresh slabs cut from 10:30 AM daily',
    image: '/images/focaccia.jpg',
    alt: 'Rosemary and cherry tomato focaccia bread slices on a rustic table',
    objectPosition: '50% 55%',
  },
  {
    id: 'best-choco-cake',
    name: 'Dark Chocolate Berry Cake',
    category: 'Cakes',
    price: '$48.00',
    tag: 'Weekend showstopper',
    description:
      'Rich cocoa sponge layered with silky vanilla bean mascarpone, finished with dark chocolate ganache drip and a crown of fresh strawberries and blueberries.',
    servedNote: 'Whole 8-inch cake or daily slices at the counter',
    image: '/images/chocolate-berry-cake.jpg',
    alt: 'Celebration chocolate drip cake topped with fresh strawberries, raspberries, and blueberries',
    objectPosition: '50% 52%',
  },
  {
    id: 'best-danish',
    name: 'Orchard Fruit Danish',
    category: 'Pastries',
    price: '$5.50',
    tag: 'Seasonal bake',
    description:
      'Crisp laminated pastry nests tucked with vanilla custard and rotating orchard fruit, roasted nuts, and light apricot glaze.',
    servedNote: 'Baked in small batches every morning',
    image: '/images/danish-pastry.jpg',
    alt: 'Flaky fruit and nut Danish pastries on a rustic wooden board',
    objectPosition: '50% 50%',
  },
  {
    id: 'best-brioche',
    name: 'Honey Brioche Loaf',
    category: 'Breads',
    price: '$10.00',
    tag: 'Sunday tradition',
    description:
      'Pillow-soft pull-apart bread enriched with local wildflower honey, pasture-raised egg yolks, and sweet cream butter.',
    servedNote: 'Ideal for French toast or weekend brunch tables',
    image: '/images/brioche-bread.jpg',
    alt: 'Golden pull-apart brioche loaf resting on a white ceramic plate',
    objectPosition: '50% 50%',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Breads
  {
    id: 'menu-country-sourdough',
    name: 'Country Sourdough Boule',
    category: 'Breads',
    price: '$9.50',
    description: 'Naturally leavened 36-hour loaf with crisp crust and tangy, chewy crumb.',
    detail: 'Vegan · 900g loaf',
    image: '/images/sourdough-board.jpg',
    alt: 'Rustic scored sourdough loaf on wooden board',
    objectPosition: '50% 50%',
  },
  {
    id: 'menu-focaccia-loaf',
    name: 'Rosemary Tomato Focaccia',
    category: 'Breads',
    price: '$7.25',
    description: 'Airy olive-oil flatbread studded with cherry tomatoes, rosemary, and flaky salt.',
    detail: 'Vegan · Half sheet',
    image: '/images/focaccia.jpg',
    alt: 'Freshly baked rosemary and tomato focaccia',
    objectPosition: '50% 55%',
  },
  {
    id: 'menu-brioche-loaf',
    name: 'Honey Brioche Pull-Apart',
    category: 'Breads',
    price: '$10.00',
    description: 'Tender, golden butter-and-honey loaf baked in braided pillow sections.',
    detail: 'Vegetarian · 650g loaf',
    image: '/images/brioche-bread.jpg',
    alt: 'Golden pull-apart brioche loaf on plate',
    objectPosition: '50% 50%',
  },
  {
    id: 'menu-shelf-loaves',
    name: 'Hearth Counter Selection',
    category: 'Breads',
    price: '$8.75',
    description: 'Daily rotating seeded rye, spelt batard, and rosemary olive loaves.',
    detail: 'Ask by phone for today’s rack',
    image: '/images/bakery-shelves.jpg',
    alt: 'Minimalist wooden bakery shelves with fresh loaves and baked goods',
    objectPosition: '50% 42%',
  },

  // Pastries
  {
    id: 'menu-butter-croissant',
    name: 'Cultured Butter Croissant',
    category: 'Pastries',
    price: '$4.75',
    description: 'Classic flaky crescent laminated with 84% butterfat European butter.',
    detail: 'Vegetarian · Best warm',
    image: '/images/croissant-rack.jpg',
    alt: 'Two golden butter croissants on a vintage tray',
    objectPosition: '50% 50%',
  },
  {
    id: 'menu-pain-chocolat',
    name: 'Pain au Chocolat',
    category: 'Pastries',
    price: '$5.25',
    description: 'Buttery laminated pocket wrapped around two batons of bittersweet chocolate.',
    detail: 'Vegetarian · Morning bake',
    image: '/images/pain-au-chocolat.jpg',
    alt: 'Pain au chocolat pastry on a ceramic plate',
    objectPosition: '50% 50%',
  },
  {
    id: 'menu-cinnamon-scroll',
    name: 'Brown Butter Cinnamon Scroll',
    category: 'Pastries',
    price: '$5.50',
    description: 'Ceylon cinnamon swirled into soft brioche dough and brushed with vanilla icing.',
    detail: 'Vegetarian · Available in 6-packs',
    image: '/images/cinnamon-roll.jpg',
    alt: 'Parchment tray of swirled glazed cinnamon rolls',
    objectPosition: '50% 50%',
  },
  {
    id: 'menu-fruit-danish',
    name: 'Orchard Fruit Danish',
    category: 'Pastries',
    price: '$5.50',
    description: 'Crisp folded pastry brimming with seasonal berries, toasted nuts, and custard.',
    detail: 'Vegetarian · Rotating fruit',
    image: '/images/danish-pastry.jpg',
    alt: 'Pair of flaky fruit and nut Danish pastries on wood',
    objectPosition: '50% 50%',
  },

  // Cakes
  {
    id: 'menu-choco-berry-cake',
    name: 'Dark Chocolate Berry Cake',
    category: 'Cakes',
    price: '$48.00',
    description: 'Layer cake with chocolate drip, whipped mascarpone cream, and fresh berries.',
    detail: 'Whole 8" · Serves 10–12',
    image: '/images/chocolate-berry-cake.jpg',
    alt: 'Chocolate drip cake decorated with fresh berries',
    objectPosition: '50% 52%',
  },
  {
    id: 'menu-lemon-drizzle',
    name: 'Lemon Drizzle Mini Cakes',
    category: 'Cakes',
    price: '$6.25',
    description: 'Zesty golden sponge soaked in Meyer lemon syrup with mint garnish.',
    detail: 'Individual or box of 4',
    image: '/images/lemon-tart.jpg',
    alt: 'Mini golden lemon cakes topped with lemon slices and mint',
    objectPosition: '50% 50%',
  },
  {
    id: 'menu-choco-cheesecake',
    name: 'Espresso Chocolate Cheesecake',
    category: 'Cakes',
    price: '$7.00',
    description: 'Velvety baked chocolate cheesecake on a dark cocoa biscuit crust.',
    detail: 'Per slice · Whole by preorder',
    image: '/images/chocolate-cheesecake.jpg',
    alt: 'Slice of chocolate cheesecake on a sunlit wooden table',
    objectPosition: '50% 58%',
  },
  {
    id: 'menu-berry-crumble',
    name: 'Berry Crumble Cake',
    category: 'Cakes',
    price: '$6.50',
    description: 'Tender almond-flour crumb layered with jammy berries and oat streusel.',
    detail: 'Per slice · Whipped cream finish',
    image: '/images/berry-cake.jpg',
    alt: 'Slice of berry crumble cake topped with whipped cream and berries',
    objectPosition: '50% 45%',
  },
  {
    id: 'menu-cranberry-bundt',
    name: 'Glazed Cranberry Mini Bundts',
    category: 'Cakes',
    price: '$5.75',
    description: 'Citrus-scented mini bundt cakes drizzled with vanilla icing and tart berries.',
    detail: 'Box of 4 · $21.00',
    image: '/images/unsplash-bakery.jpg',
    alt: 'Glazed mini bundt cakes with cranberries on a slate board',
    objectPosition: '50% 52%',
  },

  // Savory
  {
    id: 'menu-tomato-quiche',
    name: 'Heirloom Tomato Quiche',
    category: 'Savory',
    price: '$8.50',
    description: 'Flaky all-butter tart shell filled with roasted tomatoes, chives, and aged cheddar.',
    detail: 'Vegetarian · Served warm',
    image: '/images/quiche.jpg',
    alt: 'Overhead tomato and herb quiche on light marble surface',
    objectPosition: '50% 45%',
  },
  {
    id: 'menu-bruschetta',
    name: 'Sourdough Tomato Bruschetta',
    category: 'Savory',
    price: '$9.25',
    description: 'Charred country sourdough rubbed with garlic and piled with diced ripe tomatoes.',
    detail: 'Vegan · Cafe plate',
    image: '/images/bruschetta.jpg',
    alt: 'Toasted sourdough bruschetta topped with diced tomatoes and herbs',
    objectPosition: '50% 48%',
  },
  {
    id: 'menu-savory-focaccia',
    name: 'Warm Focaccia Lunch Slab',
    category: 'Savory',
    price: '$7.25',
    description: 'Thick square of herb-roasted focaccia drizzled with cold-pressed olive oil.',
    detail: 'Vegan · Ready at 10:30 AM',
    image: '/images/focaccia.jpg',
    alt: 'Slices of tomato and rosemary focaccia bread',
    objectPosition: '50% 55%',
  },
  {
    id: 'menu-counter-savories',
    name: 'Morning Savory Bakes',
    category: 'Savory',
    price: '$6.00',
    description: 'Daily muffins, cheddar twists, and flaky pastry pockets straight from the counter.',
    detail: 'Selection rotates daily',
    image: '/images/bakery-counter.jpg',
    alt: 'Bakery glass counter filled with croissants and fresh muffins',
    objectPosition: '50% 50%',
  },

  // Drinks
  {
    id: 'menu-flat-white',
    name: 'House Flat White',
    category: 'Drinks',
    price: '$4.75',
    description: 'Double ristretto pulled from locally roasted beans with silky steamed milk.',
    detail: 'Oat & almond milk available',
    image: '/images/latte-art.jpg',
    alt: 'Warm latte with rosette art in a white ceramic cup',
    objectPosition: '50% 55%',
  },
  {
    id: 'menu-iced-latte',
    name: 'Iced Oat Latte',
    category: 'Drinks',
    price: '$5.25',
    description: 'Smooth double espresso poured over crystal ice and creamy chilled oat milk.',
    detail: '16 oz · Add vanilla or honey',
    image: '/images/iced-coffee.jpg',
    alt: 'Chilled glass of layered iced coffee on a wooden table',
    objectPosition: '50% 50%',
  },
  {
    id: 'menu-iced-matcha',
    name: 'Iced Mint Matcha',
    category: 'Drinks',
    price: '$5.75',
    description: 'Stone-ground ceremonial matcha whisked cold with fresh mint leaves and milk.',
    detail: '16 oz · Lightly sweetened',
    image: '/images/iced-matcha.jpg',
    alt: 'Refreshing glass of iced matcha latte garnished with mint',
    objectPosition: '50% 45%',
  },
  {
    id: 'menu-cafe-pairing',
    name: 'Tea & Cake Dome Pairing',
    category: 'Drinks',
    price: '$9.50',
    description: 'Any loose-leaf pot of herbal or black tea paired with today’s counter slice.',
    detail: 'Dine-in cafe favorite',
    image: '/images/cake-showcase.jpg',
    alt: 'Glass cake domes on a wooden cafe counter',
    objectPosition: '50% 52%',
  },
];

export const BAKING_DAY_STEPS: TimelineStep[] = [
  {
    id: 'step-dough',
    time: '4:00 AM',
    title: 'Roll & Laminate',
    description:
      'Cold cultured butter slabs are folded into chilled dough and hand-rolled into neat croissant triangles ready to proof.',
    image: '/images/croissant-dough.jpg',
    alt: 'Hand-rolled raw croissant dough resting on parchment paper beside a rolling pin',
    objectPosition: '50% 58%',
  },
  {
    id: 'step-bake',
    time: '5:30 AM',
    title: 'Score & Steam Bake',
    description:
      'Overnight sourdough boules are slashed with a blade and loaded onto blazing hearth stones with a burst of steam.',
    image: '/images/sourdough-board.jpg',
    alt: 'Freshly baked country sourdough loaf with a deep golden ear on wood',
    objectPosition: '50% 50%',
  },
  {
    id: 'step-finish',
    time: '6:30 AM',
    title: 'Glaze & Decorate',
    description:
      'Cakes get their vanilla icing drizzle, fresh berries, and citrus zest while the espresso machine heats up for service.',
    image: '/images/unsplash-bakery.jpg',
    alt: 'Mini bundt cakes freshly glazed with berries on a dark board',
    objectPosition: '50% 50%',
  },
  {
    id: 'step-counter',
    time: '7:00 AM',
    title: 'Doors Open Warm',
    description:
      'Baskets and trays hit the glass counter still crackling, just as the first neighborhood coffee regulars walk in.',
    image: '/images/bakery-counter.jpg',
    alt: 'Warm glowing bakery display counter packed with croissants and muffins',
    objectPosition: '50% 45%',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    image: '/images/pain-au-chocolat.jpg',
    alt: 'Flaky pain au chocolat on a vintage plate',
    label: 'Pain au Chocolat',
    shape: 'arch',
  },
  {
    id: 'gal-2',
    image: '/images/cinnamon-roll.jpg',
    alt: 'Tray of warm swirled cinnamon rolls',
    label: 'Cinnamon Scrolls',
    shape: 'scallop',
  },
  {
    id: 'gal-3',
    image: '/images/lemon-tart.jpg',
    alt: 'Sunny mini lemon cakes garnished with mint',
    label: 'Lemon Drizzle',
    shape: 'arch',
  },
  {
    id: 'gal-4',
    image: '/images/focaccia.jpg',
    alt: 'Rosemary and cherry tomato focaccia',
    label: 'Garden Focaccia',
    shape: 'scallop',
  },
  {
    id: 'gal-5',
    image: '/images/latte-art.jpg',
    alt: 'Creamy espresso latte art',
    label: 'House Flat White',
    shape: 'arch',
  },
  {
    id: 'gal-6',
    image: '/images/danish-pastry.jpg',
    alt: 'Fruit and nut laminated Danish pastries',
    label: 'Orchard Danish',
    shape: 'scallop',
  },
  {
    id: 'gal-7',
    image: '/images/quiche.jpg',
    alt: 'Heirloom tomato quiche on marble',
    label: 'Tomato Quiche',
    shape: 'arch',
  },
  {
    id: 'gal-8',
    image: '/images/pastry-case.jpg',
    alt: 'Curved cafe glass pastry counter',
    label: 'Morning Counter',
    shape: 'scallop',
    objectPosition: '50% 60%',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote:
      'Replace this sample quote with a short note from a morning regular about their favorite warm pastry and coffee.',
    author: '[Customer Name 1]',
    role: 'Placeholder · Neighborhood regular',
    rating: 5,
    favorite: 'Butter Croissant',
    isPlaceholder: true,
  },
  {
    id: 'rev-2',
    quote:
      'Replace this sample quote with feedback from a family who picked up a custom birthday or celebration cake.',
    author: '[Customer Name 2]',
    role: 'Placeholder · Celebration cake pickup',
    rating: 5,
    favorite: 'Chocolate Berry Cake',
    isPlaceholder: true,
  },
  {
    id: 'rev-3',
    quote:
      'Replace this sample quote with a weekend guest review mentioning the sourdough crust, patio seating, or friendly counter.',
    author: '[Customer Name 3]',
    role: 'Placeholder · Weekend brunch guest',
    rating: 5,
    favorite: 'Country Sourdough',
    isPlaceholder: true,
  },
  {
    id: 'rev-4',
    quote:
      'Replace this sample quote with a local office or catering review praising morning pastry boxes and easy phone ordering.',
    author: '[Customer Name 4]',
    role: 'Placeholder · Bulk pastry box',
    rating: 5,
    favorite: 'Cinnamon Scroll Tray',
    isPlaceholder: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-order',
    question: 'How do I place an order or reserve a loaf?',
    answer:
      'Tap any "Order now" or "Reserve a table" button to call the bakery directly. We are happy to set aside loaves, pastry boxes, or whole cakes for same-day or weekend pickup.',
  },
  {
    id: 'faq-cakes',
    question: 'How much notice do celebration cakes need?',
    answer:
      'Most 8-inch and 10-inch celebration cakes need 48 hours notice. For tiered cakes or bulk pastry orders over 24 pieces, please give us a ring at least 5 days ahead.',
  },
  {
    id: 'faq-dietary',
    question: 'Do you offer vegan or gluten-friendly options?',
    answer:
      'Our country sourdough boule, rosemary tomato focaccia, and tomato bruschetta are naturally vegan. We also keep a small batch of flourless bakes on Fridays and weekends—call to check what is on the counter today.',
  },
  {
    id: 'faq-hours',
    question: 'What time do pastries sell out?',
    answer:
      'Weekends are lively! Croissants and cinnamon scrolls come out at 7:00 AM and again around 9:30 AM, and popular items often finish by early afternoon. Calling ahead guarantees your box.',
  },
  {
    id: 'faq-seating',
    question: 'Can we sit in the cafe or book a table?',
    answer:
      'Yes—we have sunlit window tables inside and a few sidewalk seats outside. Use "Reserve a table" for small morning groups of 4 to 8 guests.',
  },
];
