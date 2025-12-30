import type { Product } from './supabase'
import { calculateGucciXPrice } from './pricing'

// Sample Gucci products for demo (in production, sync from Gucci API)
export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: '1',
    gucci_id: 'GG-JACKET-001',
    name: 'GG Canvas Bomber Jacket',
    description: 'Iconic GG canvas bomber jacket with leather trim. A statement piece that defines luxury streetwear.',
    category: 'outerwear',
    gucci_price: 2800,
    guccix_price: calculateGucciXPrice(2800),
    images: ['/products/gg-bomber-1.jpg', '/products/gg-bomber-2.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Beige/Ebony', 'Black'],
    inventory: 150,
    collection: 'street-heat',
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    gucci_id: 'GG-HOODIE-001',
    name: 'Interlocking G Cotton Hoodie',
    description: 'Oversized cotton hoodie with embroidered Interlocking G. Comfort meets couture.',
    category: 'tops',
    gucci_price: 1500,
    guccix_price: calculateGucciXPrice(1500),
    images: ['/products/gg-hoodie-1.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Red'],
    inventory: 300,
    collection: 'flex-basics',
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    gucci_id: 'GG-SNEAKER-001',
    name: 'Screener GG Leather Sneaker',
    description: 'Vintage-inspired leather sneaker with distressed effect. Web stripe detail.',
    category: 'footwear',
    gucci_price: 1250,
    guccix_price: calculateGucciXPrice(1250),
    images: ['/products/screener-1.jpg', '/products/screener-2.jpg'],
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
    colors: ['White/Green/Red', 'Black'],
    inventory: 200,
    collection: 'street-heat',
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    gucci_id: 'GG-BAG-001',
    name: 'GG Marmont Matelassé Belt Bag',
    description: 'Chevron leather belt bag with GG hardware. Hands-free luxury.',
    category: 'bags',
    gucci_price: 1650,
    guccix_price: calculateGucciXPrice(1650),
    images: ['/products/marmont-belt-1.jpg'],
    sizes: ['One Size'],
    colors: ['Black', 'Dusty Pink', 'White'],
    inventory: 100,
    collection: 'activism-core',
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    gucci_id: 'GG-CAP-001',
    name: 'Original GG Canvas Baseball Hat',
    description: 'Classic baseball hat in original GG canvas with leather trim.',
    category: 'accessories',
    gucci_price: 430,
    guccix_price: calculateGucciXPrice(430),
    images: ['/products/gg-cap-1.jpg'],
    sizes: ['S', 'M', 'L'],
    colors: ['Beige/Ebony', 'Black/Grey'],
    inventory: 500,
    collection: 'flex-basics',
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '6',
    gucci_id: 'GG-TRACK-001',
    name: 'Technical Jersey Track Jacket',
    description: 'Track jacket in technical jersey with Web stripe. Sport meets luxury.',
    category: 'outerwear',
    gucci_price: 1800,
    guccix_price: calculateGucciXPrice(1800),
    images: ['/products/track-jacket-1.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Red', 'Blue'],
    inventory: 175,
    collection: 'street-heat',
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '7',
    gucci_id: 'GG-SCARF-001',
    name: 'GG Jacquard Wool Silk Scarf',
    description: 'Luxurious wool silk scarf with GG pattern. Warmth with signature style.',
    category: 'accessories',
    gucci_price: 520,
    guccix_price: calculateGucciXPrice(520),
    images: ['/products/gg-scarf-1.jpg'],
    sizes: ['One Size'],
    colors: ['Beige/Brown', 'Black/Grey', 'Red/Blue'],
    inventory: 250,
    collection: 'activism-core',
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '8',
    gucci_id: 'GG-WALLET-001',
    name: 'GG Supreme Wallet',
    description: 'Bi-fold wallet in GG Supreme canvas with leather trim.',
    category: 'accessories',
    gucci_price: 450,
    guccix_price: calculateGucciXPrice(450),
    images: ['/products/gg-wallet-1.jpg'],
    sizes: ['One Size'],
    colors: ['Beige/Ebony', 'Black'],
    inventory: 400,
    collection: 'flex-basics',
    active: true,
    created_at: new Date().toISOString(),
  },
]

// Collection metadata
export const COLLECTIONS = {
  'street-heat': {
    name: 'Street Heat',
    description: 'High-impact pieces that turn heads. For those who demand attention.',
    heroImage: '/collections/street-heat.jpg',
  },
  'activism-core': {
    name: 'Activism Core',
    description: 'Luxury with purpose. Every piece funds our homeless outreach program.',
    heroImage: '/collections/activism-core.jpg',
  },
  'flex-basics': {
    name: 'Flex Basics',
    description: 'Everyday luxury. Signature pieces that elevate any outfit.',
    heroImage: '/collections/flex-basics.jpg',
  },
  'signature': {
    name: 'Signature',
    description: 'Timeless Gucci classics. Investment pieces that never go out of style.',
    heroImage: '/collections/signature.jpg',
  },
}

// Get products by collection
export function getProductsByCollection(collection: string): Product[] {
  return SAMPLE_PRODUCTS.filter(p => p.collection === collection)
}

// Get products by category
export function getProductsByCategory(category: string): Product[] {
  return SAMPLE_PRODUCTS.filter(p => p.category === category)
}

// Search products
export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase()
  return SAMPLE_PRODUCTS.filter(
    p =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery)
  )
}

// Get featured products (for homepage)
export function getFeaturedProducts(limit: number = 4): Product[] {
  return SAMPLE_PRODUCTS.slice(0, limit)
}
