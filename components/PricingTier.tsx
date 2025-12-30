'use client'

import { Check, Star } from 'lucide-react'
import Link from 'next/link'

interface TierInfo {
  name: string
  description: string
  features: string[]
  discount: string
  minOrder?: string
  highlighted?: boolean
}

const TIERS: Record<string, TierInfo> = {
  bronze: {
    name: 'Bronze',
    description: 'Getting started with GucciX',
    features: [
      'Access to full catalog',
      'Standard 2x pricing',
      'Email support',
      'Basic analytics',
    ],
    discount: '0%',
    minOrder: 'No minimum',
  },
  silver: {
    name: 'Silver',
    description: 'Growing partnerships',
    features: [
      'Everything in Bronze',
      '5% tier discount',
      'Priority support',
      'Net-15 invoicing',
      'Dedicated account manager',
    ],
    discount: '5%',
    minOrder: '$25,000/quarter',
  },
  gold: {
    name: 'Gold',
    description: 'Established partners',
    features: [
      'Everything in Silver',
      '10% tier discount',
      'Net-30 invoicing',
      'Custom collections',
      'Co-marketing opportunities',
      'Early access to drops',
    ],
    discount: '10%',
    minOrder: '$100,000/quarter',
    highlighted: true,
  },
  platinum: {
    name: 'Platinum',
    description: 'Strategic partners',
    features: [
      'Everything in Gold',
      '15% tier discount',
      'Net-60 invoicing',
      'White-label options',
      'Exclusive products',
      'Board seat on Impact Council',
      'Custom activation support',
    ],
    discount: '15%',
    minOrder: '$500,000/quarter',
  },
}

export default function PricingTier({
  tier = 'all',
  accountType = 'retailer'
}: {
  tier?: string
  accountType?: string
}) {
  const tiers: [string, TierInfo][] = tier === 'all'
    ? Object.entries(TIERS)
    : ([[tier, TIERS[tier]]] as [string, TierInfo][]).filter(([, info]) => info)

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-heading">B2B Partnership Tiers</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose the tier that fits your business. All tiers include access to
            our full luxury catalog with the GucciX impact premium.
          </p>
        </div>

        <div className={`grid gap-8 ${
          tiers.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' :
          tiers.length === 3 ? 'md:grid-cols-3' :
          tiers.length === 2 ? 'md:grid-cols-2 max-w-4xl mx-auto' :
          'max-w-md mx-auto'
        }`}>
          {tiers.map(([key, info]) => (
            <div
              key={key}
              className={`relative card ${
                info.highlighted
                  ? 'border-2 border-gucci-gold ring-4 ring-gucci-gold/10'
                  : ''
              }`}
            >
              {info.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gucci-gold text-gucci-black px-4 py-1
                                 text-xs uppercase tracking-wider font-bold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[...Array(
                    key === 'bronze' ? 1 :
                    key === 'silver' ? 2 :
                    key === 'gold' ? 3 : 4
                  )].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gucci-gold text-gucci-gold" />
                  ))}
                </div>
                <h3 className="text-xl font-display font-bold">{info.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{info.description}</p>
              </div>

              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-gucci-black">
                  {info.discount}
                </div>
                <div className="text-sm text-gray-500">Tier Discount</div>
                {info.minOrder && (
                  <div className="text-xs text-impact-orange mt-2">
                    Min: {info.minOrder}
                  </div>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {info.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-gucci-green flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/account/signup?tier=${key}&type=${accountType}`}
                className={`block text-center py-3 ${
                  info.highlighted ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>

        {/* Account Type Note */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            Pricing shown for {accountType} accounts.
            <Link href="/pricing" className="text-impact-orange hover:underline ml-1">
              View all account types
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
