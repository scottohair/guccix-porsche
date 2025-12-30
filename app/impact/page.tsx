'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Heart, Users, MapPin, DollarSign, TrendingUp,
  Calendar, ArrowRight, Play, ChevronRight
} from 'lucide-react'

// Impact statistics
const IMPACT_STATS = {
  totalOutfitted: 847,
  totalJackets: 1203,
  citiesReached: 12,
  totalDonations: 156420,
  monthlyGrowth: 23,
}

// Cities with impact
const CITIES = [
  { name: 'San Francisco', state: 'CA', outfitted: 234, active: true },
  { name: 'Los Angeles', state: 'CA', outfitted: 189, active: true },
  { name: 'New York', state: 'NY', outfitted: 156, active: true },
  { name: 'Miami', state: 'FL', outfitted: 98, active: true },
  { name: 'Seattle', state: 'WA', outfitted: 67, active: true },
  { name: 'Chicago', state: 'IL', outfitted: 45, active: false },
  { name: 'Austin', state: 'TX', outfitted: 32, active: false },
  { name: 'Denver', state: 'CO', outfitted: 26, active: false },
]

// Impact stories
const STORIES = [
  {
    id: '1',
    title: 'Marcus Found Warmth in the Tenderloin',
    description: 'After 3 years on the streets, Marcus received a GucciX jacket equipped with temperature sensors. The jacket\'s connected sensors helped outreach workers locate him during a cold snap.',
    city: 'San Francisco',
    date: '2024-12-15',
    image: '/impact/story-1.jpg',
    featured: true,
  },
  {
    id: '2',
    title: 'Venice Beach Distribution Event',
    description: '45 individuals received smart garments during our largest single-day distribution. Local influencers documented the event, driving $12K in same-day sales.',
    city: 'Los Angeles',
    date: '2024-12-10',
    image: '/impact/story-2.jpg',
    featured: true,
  },
  {
    id: '3',
    title: 'Healthcare Connection in NYC',
    description: 'Biometric data from GucciX jackets helped identify 3 individuals with concerning vital signs, connecting them with mobile healthcare units.',
    city: 'New York',
    date: '2024-12-05',
    image: '/impact/story-3.jpg',
    featured: false,
  },
  {
    id: '4',
    title: 'Art Basel Miami Partnership',
    description: 'GucciX collaborated with street artists to customize jackets distributed to Miami\'s homeless community, creating wearable art with purpose.',
    city: 'Miami',
    date: '2024-12-01',
    image: '/impact/story-4.jpg',
    featured: false,
  },
]

// Fund allocation
const FUND_ALLOCATION = [
  { category: 'Smart Garments', percentage: 45, description: 'Purchase and distribution of tech-enabled clothing' },
  { category: 'Outreach Teams', percentage: 25, description: 'Street teams, coordinators, and support staff' },
  { category: 'Healthcare Partners', percentage: 15, description: 'Mobile health units and medical supplies' },
  { category: 'Technology', percentage: 10, description: 'Sensors, connectivity, and data infrastructure' },
  { category: 'Operations', percentage: 5, description: 'Administrative and logistics costs' },
]

export default function ImpactPage() {
  const [selectedCity, setSelectedCity] = useState<string | null>(null)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-gucci-black via-gray-900 to-gucci-black py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-impact-orange/20 text-impact-orange px-4 py-2 text-sm font-medium mb-6">
            IMPACT DASHBOARD
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Fashion That Changes Lives
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
            50% of every GucciX purchase funds our homeless outreach program.
            Smart garments with embedded sensors provide warmth, health monitoring,
            and connectivity to those in need.
          </p>

          {/* Live Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur border border-white/10 p-6 rounded-lg">
              <Users className="w-8 h-8 text-impact-orange mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-1">
                {IMPACT_STATS.totalOutfitted.toLocaleString()}
              </div>
              <div className="text-gray-400 text-sm">People Outfitted</div>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 p-6 rounded-lg">
              <Heart className="w-8 h-8 text-impact-orange mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-1">
                {IMPACT_STATS.totalJackets.toLocaleString()}
              </div>
              <div className="text-gray-400 text-sm">Garments Distributed</div>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 p-6 rounded-lg">
              <MapPin className="w-8 h-8 text-impact-orange mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-1">
                {IMPACT_STATS.citiesReached}
              </div>
              <div className="text-gray-400 text-sm">Cities Reached</div>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 p-6 rounded-lg">
              <DollarSign className="w-8 h-8 text-impact-orange mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-1">
                ${(IMPACT_STATS.totalDonations / 1000).toFixed(0)}K
              </div>
              <div className="text-gray-400 text-sm">Funds Deployed</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-8 text-green-400">
            <TrendingUp className="w-5 h-5" />
            <span>{IMPACT_STATS.monthlyGrowth}% growth this month</span>
          </div>
        </div>
      </section>

      {/* City Map */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading">Cities We've Reached</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Our street teams operate in major cities across the country,
              with plans to expand internationally in 2025.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CITIES.map((city) => (
              <button
                key={city.name}
                onClick={() => setSelectedCity(city.name)}
                className={`p-4 border rounded-lg text-left transition-all ${
                  selectedCity === city.name
                    ? 'border-impact-orange bg-impact-orange/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold">{city.name}, {city.state}</span>
                  {city.active && (
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  )}
                </div>
                <div className="text-2xl font-bold text-impact-orange">
                  {city.outfitted}
                </div>
                <div className="text-sm text-gray-500">people outfitted</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="section-heading">Impact Stories</h2>
              <p className="text-gray-600 mt-2">
                Real stories from the streets
              </p>
            </div>
            <Link
              href="/impact/stories"
              className="text-impact-orange hover:underline flex items-center gap-1"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {STORIES.filter(s => s.featured).map((story) => (
              <div
                key={story.id}
                className="group relative overflow-hidden rounded-lg border border-gray-200"
              >
                <div className="aspect-video bg-gray-200 flex items-center justify-center">
                  <Play className="w-16 h-16 text-gray-400" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {story.city}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(story.date).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{story.title}</h3>
                  <p className="text-gray-600">{story.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {STORIES.filter(s => !s.featured).map((story) => (
              <div
                key={story.id}
                className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
              >
                <div className="w-24 h-24 bg-gray-200 rounded flex-shrink-0 flex items-center justify-center">
                  <Play className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                    <span>{story.city}</span>
                    <span>•</span>
                    <span>{new Date(story.date).toLocaleDateString()}</span>
                  </div>
                  <h3 className="font-bold mb-1">{story.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{story.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fund Transparency */}
      <section className="py-20 bg-gucci-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              Where Your Money Goes
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Complete transparency on how impact funds are allocated.
              Every dollar is tracked and reported quarterly.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {FUND_ALLOCATION.map((item, i) => (
              <div key={item.category} className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{item.category}</span>
                  <span className="text-impact-orange font-bold">{item.percentage}%</span>
                </div>
                <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-impact-orange to-gucci-gold rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/impact/reports"
              className="inline-flex items-center gap-2 text-impact-orange hover:underline"
            >
              View Financial Reports <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-impact-orange">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
            Join the Movement
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Every purchase makes a difference. Shop luxury with purpose.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-white text-gucci-black px-8 py-4 font-bold hover:bg-gray-100 transition-colors"
            >
              Shop Now
            </Link>
            <Link
              href="/account/signup"
              className="bg-transparent text-white px-8 py-4 font-bold border-2 border-white hover:bg-white hover:text-gucci-black transition-colors"
            >
              Become a Partner
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
