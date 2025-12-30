import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Server-side client with service role key
export const supabaseAdmin = createClient(
  supabaseUrl,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

// Types for our database
export type AccountType = 'retailer' | 'corporate' | 'influencer' | 'dropshipper'

export interface Account {
  id: string
  email: string
  company_name: string
  account_type: AccountType
  tier: 'bronze' | 'silver' | 'gold' | 'platinum'
  referral_code?: string
  commission_rate?: number
  created_at: string
  metadata?: Record<string, unknown>
}

export interface Product {
  id: string
  gucci_id: string
  name: string
  description: string
  category: string
  gucci_price: number
  guccix_price: number // 2x markup
  images: string[]
  sizes: string[]
  colors: string[]
  inventory: number
  collection: 'street-heat' | 'activism-core' | 'flex-basics' | 'signature'
  active: boolean
  created_at: string
}

export interface Order {
  id: string
  account_id: string
  items: OrderItem[]
  subtotal: number
  discount: number
  total: number
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  payment_status: 'pending' | 'paid' | 'invoiced' | 'overdue'
  invoice_id?: string
  shipping_address: Address
  referral_code?: string
  created_at: string
}

export interface OrderItem {
  product_id: string
  product_name: string
  quantity: number
  size: string
  color: string
  unit_price: number
  total: number
}

export interface Address {
  name: string
  company?: string
  line1: string
  line2?: string
  city: string
  state: string
  postal_code: string
  country: string
}

export interface ImpactMetrics {
  id: string
  total_outfitted: number
  total_jackets: number
  cities_reached: string[]
  total_donations: number
  updated_at: string
}

export interface ImpactStory {
  id: string
  title: string
  description: string
  city: string
  date: string
  images: string[]
  video_url?: string
  featured: boolean
}
