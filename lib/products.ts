export type ProductBadge = 'Best Seller' | 'Organic' | 'New' | 'Bulk';

export interface Product {
  id: string;
  name: string;
  price: number;
  weight: string;
  badge: ProductBadge;
  description: string;
  longDescription: string;
  emoji: string;
  gradientFrom: string;
  gradientTo: string;
  features: string[];
  inStock: boolean;
  stripePriceId?: string;
}

export const products: Product[] = [
  {
    id: 'premium-worm-castings',
    name: 'Redrose Premium Worm Castings',
    price: 1200,
    weight: '5kg',
    badge: 'Best Seller',
    description: 'Ultra-rich vermicast packed with beneficial microbes and nutrients.',
    longDescription:
      'Our signature worm castings are produced from 100% organic matter, processed by red wigglers for 60+ days. Rich in humic acids, beneficial bacteria, and slow-release nutrients.',
    emoji: '🪱',
    gradientFrom: '#1a4a1a',
    gradientTo: '#0d2b0d',
    features: ['Rich in NPK', 'Beneficial microbes', 'pH balanced', 'Odour free'],
    inStock: true,
  },
  {
    id: 'organic-soil-conditioner',
    name: 'Organic Soil Conditioner',
    price: 950,
    weight: '10kg',
    badge: 'Organic',
    description: 'Deep-conditioning formula to revitalize depleted garden soils.',
    longDescription:
      'A blend of vermicompost, biochar, and natural minerals. Improves soil structure, water retention, and microbial activity for healthier root development.',
    emoji: '🌱',
    gradientFrom: '#1e5c1e',
    gradientTo: '#1a4a1a',
    features: ['Improves drainage', 'Boosts microbial life', 'Carbon rich', 'Long-lasting'],
    inStock: true,
  },
  {
    id: 'garden-bloom-nutrient-mix',
    name: 'Garden Bloom Nutrient Mix',
    price: 1450,
    weight: '3kg',
    badge: 'New',
    description: 'Specialized blend for flowering plants and fruiting vegetables.',
    longDescription:
      'Formulated specifically for flowering stages. Higher phosphorus and potassium ratios from natural sources encourage abundant blooms and fruit set.',
    emoji: '🌸',
    gradientFrom: '#2d7a2d',
    gradientTo: '#1e5c1e',
    features: ['Bloom booster', 'Natural phosphorus', 'Fruit set formula', 'Safe for bees'],
    inStock: true,
  },
  {
    id: 'farm-vermicompost-pack',
    name: 'Farm Vermicompost Pack',
    price: 4800,
    weight: '50kg',
    badge: 'Bulk',
    description: 'Commercial-grade vermicompost for large-scale agricultural use.',
    longDescription:
      'Designed for commercial farms and large gardens. Our farm pack delivers consistent quality vermicompost in bulk quantities, perfect for field application.',
    emoji: '🌾',
    gradientFrom: '#0d2b0d',
    gradientTo: '#061806',
    features: ['Commercial grade', 'Bulk savings', 'Farm tested', 'Free delivery 50kg+'],
    inStock: true,
  },
];

export const getBadgeColor = (badge: ProductBadge): string => {
  const colors: Record<ProductBadge, string> = {
    'Best Seller': 'bg-gold-400 text-brand-900',
    Organic: 'bg-brand-500 text-white',
    New: 'bg-blue-500 text-white',
    Bulk: 'bg-orange-500 text-white',
  };
  return colors[badge];
};
