'use client'

import { useEffect, useState } from 'react'
import { Heart, MapPin, DollarSign, Shirt } from 'lucide-react'

interface ImpactStats {
  totalOutfitted: number
  totalJackets: number
  citiesReached: number
  totalDonations: number
}

// Demo data - in production, fetch from Supabase
const DEMO_STATS: ImpactStats = {
  totalOutfitted: 847,
  totalJackets: 1243,
  citiesReached: 4,
  totalDonations: 156420,
}

function AnimatedNumber({ value, prefix = '', suffix = '' }: {
  value: number
  prefix?: string
  suffix?: string
}) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const duration = 2000 // 2 seconds
    const steps = 60
    const increment = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setDisplayValue(value)
        clearInterval(timer)
      } else {
        setDisplayValue(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [value])

  return (
    <span className="animate-counter">
      {prefix}{displayValue.toLocaleString()}{suffix}
    </span>
  )
}

export default function ImpactCounter({
  variant = 'default'
}: {
  variant?: 'default' | 'compact' | 'hero'
}) {
  const stats = DEMO_STATS

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-impact-orange" />
          <span className="font-bold">{stats.totalOutfitted}</span>
          <span className="text-gray-500">people outfitted</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-impact-orange" />
          <span className="font-bold">{stats.citiesReached}</span>
          <span className="text-gray-500">cities</span>
        </div>
      </div>
    )
  }

  if (variant === 'hero') {
    return (
      <div className="bg-gucci-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl md:text-4xl font-display font-bold mb-12">
            Our Impact in Numbers
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16
                            bg-impact-orange/20 rounded-full mb-4">
                <Heart className="w-8 h-8 text-impact-orange" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-gucci-gold mb-2">
                <AnimatedNumber value={stats.totalOutfitted} />
              </div>
              <div className="text-gray-400 uppercase tracking-wider text-sm">
                People Outfitted
              </div>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16
                            bg-impact-orange/20 rounded-full mb-4">
                <Shirt className="w-8 h-8 text-impact-orange" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-gucci-gold mb-2">
                <AnimatedNumber value={stats.totalJackets} />
              </div>
              <div className="text-gray-400 uppercase tracking-wider text-sm">
                Luxury Jackets
              </div>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16
                            bg-impact-orange/20 rounded-full mb-4">
                <MapPin className="w-8 h-8 text-impact-orange" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-gucci-gold mb-2">
                <AnimatedNumber value={stats.citiesReached} />
              </div>
              <div className="text-gray-400 uppercase tracking-wider text-sm">
                Cities Reached
              </div>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16
                            bg-impact-orange/20 rounded-full mb-4">
                <DollarSign className="w-8 h-8 text-impact-orange" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-gucci-gold mb-2">
                <AnimatedNumber value={stats.totalDonations} prefix="$" />
              </div>
              <div className="text-gray-400 uppercase tracking-wider text-sm">
                Impact Fund
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 max-w-2xl mx-auto">
              Every purchase at GucciX contributes to our mission. 50% of profits
              fund luxury outreach programs for homeless communities in major cities.
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Default variant
  return (
    <div className="bg-gray-50 p-8">
      <h3 className="text-xl font-display font-bold mb-6">
        Your Impact
      </h3>

      <div className="grid grid-cols-2 gap-6">
        <div className="card text-center">
          <Heart className="w-8 h-8 text-impact-orange mx-auto mb-2" />
          <div className="text-2xl font-bold">{stats.totalOutfitted}</div>
          <div className="text-sm text-gray-500">People Outfitted</div>
        </div>

        <div className="card text-center">
          <Shirt className="w-8 h-8 text-impact-orange mx-auto mb-2" />
          <div className="text-2xl font-bold">{stats.totalJackets}</div>
          <div className="text-sm text-gray-500">Jackets Donated</div>
        </div>

        <div className="card text-center">
          <MapPin className="w-8 h-8 text-impact-orange mx-auto mb-2" />
          <div className="text-2xl font-bold">{stats.citiesReached}</div>
          <div className="text-sm text-gray-500">Cities</div>
        </div>

        <div className="card text-center">
          <DollarSign className="w-8 h-8 text-impact-orange mx-auto mb-2" />
          <div className="text-2xl font-bold">${stats.totalDonations.toLocaleString()}</div>
          <div className="text-sm text-gray-500">Impact Fund</div>
        </div>
      </div>
    </div>
  )
}
