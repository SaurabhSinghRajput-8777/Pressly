export const SITE_CONFIG = {
  brandName: 'Pressly',
  tagline: 'Pure, Cold-Pressed Staples. Straight From the Harvest.',
  description:
    'Zero heat. Zero chemical solvents. 100% unrefined oils and natural jaggery crafted in small batches.',
  fssaiPlaceholder: 'FSSAI Lic. No. 12345678901234 (Placeholder)',
  originPlaceholder: '671/4 Patel Nagar, Muzaffarnagar, Uttar Pradesh 251001',
  whatsappDisplay: '+91 70110 80814',
  frameCount: 230,
  framePathTemplate: '/frames-pouring/frame_{index}.webp',
} as const;

export const NAV_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'Why Pressly', href: '#why-pressly' },
] as const;

export interface StoryBeat {
  id: string;
  step: string;
  range: string;
  title: string;
  description: string;
}

export const STORY_BEATS: StoryBeat[] = [
  {
    id: 'harvest',
    step: '01',
    range: '0% – 33%',
    title: 'The Harvest',
    description:
      'Sun-ripened yellow and black mustard seeds, fresh coconuts, and farm-fresh sugarcane sourced directly from partner growers.',
  },
  {
    id: 'extraction',
    step: '02',
    range: '34% – 66%',
    title: 'The Cold Extraction',
    description:
      'Slow, low-temperature pressing below 45°C to lock in natural essential fatty acids, vitamins, and authentic aroma.',
  },
  {
    id: 'pour',
    step: '03',
    range: '67% – 100%',
    title: 'The Pure Pour',
    description:
      'Unfiltered, lab-tested golden oil pouring into clean, food-grade glass bottles with zero preservatives or argemone adulteration.',
  },
];

export interface ComparisonRow {
  feature: string;
  pressly: string;
  refined: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Extraction Method',
    pressly: 'Cold-Pressed (< 45°C)',
    refined: 'High-Heat Expeller (> 200°C)',
  },
  {
    feature: 'Chemical Solvents',
    pressly: 'Zero Hexane / Zero Refining',
    refined: 'Hexane-Extracted & Bleached',
  },
  {
    feature: 'Natural Aroma & Nutrients',
    pressly: '100% Retained',
    refined: 'Stripped & Deodorized',
  },
  {
    feature: 'Batch Testing',
    pressly: 'Lab-Tested Every Batch',
    refined: 'Mass Blended',
  },
];

export const TRUST_BADGES = [
  { label: 'FSSAI Certified', note: 'Food-grade compliant' },
  { label: '100% Lab-Tested', note: 'Every batch verified' },
  { label: 'Zero Preservatives', note: 'No argemone or additives' },
  { label: 'Farm-Direct Sourcing', note: 'Partnered harvest growers' },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Why does cold-pressing below 45°C matter?',
    answer:
      'High-heat expellers (>200°C) and hexane solvents strip away natural antioxidants, vitamins, and aroma. Slow cold-pressing preserves the oil’s natural nutrition and authentic taste.',
  },
  {
    question: 'How long do Pressly oils and jaggery stay fresh without preservatives?',
    answer:
      'Because we bottle in food-grade glass with zero moisture or chemical additives, our cold-pressed oils stay fresh for 9–12 months when stored in a cool, dry place away from direct sunlight.',
  },
  {
    question: 'How do I place an order or request bulk pricing?',
    answer:
      'Tap any "Enquire Now" or "Chat on WhatsApp" button to message us directly with your preferred product and pack size (250ml to 5L / 5kg). We share live batch pricing and delivery details right away.',
  },
  {
    question: 'What is the difference between Yellow and Black Mustard Oil?',
    answer:
      'Yellow Mustard Oil is milder and golden, ideal for everyday sautéing and frying. Black Mustard Oil has bold, authentic pungency suited for tadka, curries, and traditional pickles.',
  },
];
