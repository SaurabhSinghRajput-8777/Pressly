export const SITE_CONFIG = {
  brandName: 'Pressly',
  tagline: 'Pure, Cold-Pressed Staples. Straight From the Harvest.',
  description:
    'Zero heat. Zero chemical solvents. 100% unrefined oils and natural jaggery crafted in small batches.',
  fssaiPlaceholder: 'FSSAI Lic. No. 12345678901234 (Placeholder)',
  originPlaceholder: 'Partner Farms & Cold-Press Mill, India (Placeholder)',
  whatsappDisplay: '+91 XXXXX XXXXX',
  frameCount: 87,
  framePathTemplate: '/frames/frame_{index}.webp',
} as const;

export const NAV_LINKS = [
  { label: 'Our Process', href: '#process' },
  { label: 'Products', href: '#products' },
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
