export type PackSize = string;

export interface Product {
  id: string;
  name: string;
  badge: string;
  description: string;
  image: string;
  imageAlt: string;
  sizes: PackSize[];
  defaultSize: PackSize;
  accentTone: string;
}

// Format: Country code + number without '+' or spaces (e.g., "919876543210")
export const WHATSAPP_NUMBER = '917011080814';

export function createWhatsAppUrl(options?: {
  productName?: string;
  size?: string;
  mode?: 'general' | 'product' | 'bulk';
}): string {
  const mode = options?.mode ?? 'general';

  let text =
    'Hi Pressly! I would like to enquire about your cold-pressed oils and natural jaggery.';

  if (mode === 'bulk') {
    text =
      'Hi Pressly! I am interested in bulk / gifting pricing for your cold-pressed oils and jaggery.';
  } else if (mode === 'product' && options?.productName && options?.size) {
    text = `Hi Pressly! I would like to enquire about ${options.productName} (${options.size}). Please share pricing and delivery details.`;
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const PRODUCTS: Product[] = [
  {
    id: 'yellow-mustard',
    name: 'Yellow Mustard Oil',
    badge: '100% Cold-Pressed',
    description:
      'Mild, golden, heart-healthy oil ideal for everyday sautéing and frying.',
    image: '/images/products/product-1.webp',
    imageAlt: 'Pressly Cold-Pressed Yellow Mustard Oil',
    sizes: ['500ml', '1L', '5L'],
    defaultSize: '1L',
    accentTone: 'bg-[#FBF3DC]',
  },
  {
    id: 'black-mustard',
    name: 'Black Mustard Oil',
    badge: 'Authentic Pungency',
    description:
      'Bold, authentic pungency and high natural antioxidants for tadka, curries, and pickles.',
    image: '/images/products/product-4.webp',
    imageAlt: 'Pressly Cold-Pressed Black Mustard Oil',
    sizes: ['500ml', '1L', '5L'],
    defaultSize: '1L',
    accentTone: 'bg-[#F3EFE4]',
  },
  {
    id: 'virgin-coconut',
    name: 'Virgin Coconut Oil',
    badge: 'Raw & Unrefined',
    description:
      '100% raw, unrefined, cold-extracted from fresh coconut milk; multi-purpose for cooking, skin, and hair.',
    image: '/images/products/product-3.webp',
    imageAlt: 'Pressly Virgin Coconut Oil',
    sizes: ['250ml', '500ml', '1L'],
    defaultSize: '500ml',
    accentTone: 'bg-[#EFF4EE]',
  },
  {
    id: 'natural-jaggery',
    name: 'Natural Jaggery',
    badge: 'Sulphur-Free',
    description:
      'Chemical-free, sulphur-free, iron-rich traditional sweetener crafted from pure sugarcane juice.',
    image: '/images/products/product-2.webp',
    imageAlt: 'Pressly Natural Jaggery',
    sizes: ['500g', '1kg', '5kg'],
    defaultSize: '1kg',
    accentTone: 'bg-[#F7EBDC]',
  },
];
