import type { AccountType } from './supabase'

// Base markup: 2x on all Gucci.com prices
export const BASE_MARKUP = 2.0

// Tier discounts for B2B accounts
export const TIER_DISCOUNTS: Record<string, number> = {
  bronze: 0,      // No discount
  silver: 0.05,   // 5% off
  gold: 0.10,     // 10% off
  platinum: 0.15, // 15% off
}

// Account type base discounts
export const ACCOUNT_TYPE_DISCOUNTS: Record<AccountType, number> = {
  retailer: 0.30,      // 30% off for wholesale (1.4x Gucci retail)
  corporate: 0,        // Full 2x for corporate gifting
  influencer: 0,       // Full 2x, but gets commission instead
  dropshipper: 0.10,   // 10% off for dropshippers
}

// Volume discount thresholds
export const VOLUME_DISCOUNTS = [
  { minQuantity: 50, discount: 0.05 },
  { minQuantity: 100, discount: 0.10 },
  { minQuantity: 250, discount: 0.15 },
  { minQuantity: 500, discount: 0.20 },
]

// Influencer commission rates by tier
export const INFLUENCER_COMMISSIONS: Record<string, number> = {
  bronze: 0.15,   // 15% commission
  silver: 0.18,   // 18% commission
  gold: 0.20,     // 20% commission
  platinum: 0.25, // 25% commission
}

/**
 * Calculate GucciX price from Gucci.com price
 */
export function calculateGucciXPrice(gucciPrice: number): number {
  return Math.ceil(gucciPrice * BASE_MARKUP)
}

/**
 * Calculate final price for a B2B account
 */
export function calculateAccountPrice({
  basePrice,
  accountType,
  tier,
  quantity = 1,
}: {
  basePrice: number
  accountType: AccountType
  tier: string
  quantity?: number
}): {
  unitPrice: number
  subtotal: number
  discount: number
  total: number
  breakdown: string[]
} {
  const breakdown: string[] = []
  let currentPrice = basePrice
  let totalDiscount = 0

  // Apply account type discount
  const accountDiscount = ACCOUNT_TYPE_DISCOUNTS[accountType]
  if (accountDiscount > 0) {
    const discountAmount = currentPrice * accountDiscount
    totalDiscount += discountAmount
    currentPrice -= discountAmount
    breakdown.push(`${accountType} discount: -${(accountDiscount * 100).toFixed(0)}%`)
  }

  // Apply tier discount
  const tierDiscount = TIER_DISCOUNTS[tier] || 0
  if (tierDiscount > 0) {
    const discountAmount = currentPrice * tierDiscount
    totalDiscount += discountAmount
    currentPrice -= discountAmount
    breakdown.push(`${tier} tier: -${(tierDiscount * 100).toFixed(0)}%`)
  }

  // Apply volume discount
  const volumeDiscount = VOLUME_DISCOUNTS
    .filter(v => quantity >= v.minQuantity)
    .sort((a, b) => b.discount - a.discount)[0]

  if (volumeDiscount) {
    const discountAmount = currentPrice * volumeDiscount.discount
    totalDiscount += discountAmount
    currentPrice -= discountAmount
    breakdown.push(`Volume (${quantity}+ units): -${(volumeDiscount.discount * 100).toFixed(0)}%`)
  }

  const subtotal = basePrice * quantity
  const total = currentPrice * quantity

  return {
    unitPrice: Math.ceil(currentPrice),
    subtotal: Math.ceil(subtotal),
    discount: Math.ceil(totalDiscount * quantity),
    total: Math.ceil(total),
    breakdown,
  }
}

/**
 * Calculate influencer commission for an order
 */
export function calculateInfluencerCommission(
  orderTotal: number,
  tier: string
): number {
  const rate = INFLUENCER_COMMISSIONS[tier] || INFLUENCER_COMMISSIONS.bronze
  return Math.ceil(orderTotal * rate)
}

/**
 * Calculate impact fund allocation (50% of profit)
 */
export function calculateImpactAllocation(orderTotal: number): number {
  // Assuming ~50% gross margin on 2x markup
  const grossProfit = orderTotal * 0.5
  // 50% of profit goes to impact fund
  return Math.ceil(grossProfit * 0.5)
}

/**
 * Format price for display
 */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

/**
 * Format discount percentage
 */
export function formatDiscount(discount: number): string {
  return `${(discount * 100).toFixed(0)}%`
}
