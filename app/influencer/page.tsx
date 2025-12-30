'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  TrendingUp, DollarSign, Users, Share2, Copy, Check,
  ArrowRight, Instagram, Youtube, Twitter, ExternalLink
} from 'lucide-react'
import { formatPrice, INFLUENCER_COMMISSIONS } from '@/lib/pricing'

// Demo influencer data
const DEMO_INFLUENCER = {
  id: 'inf_demo123',
  name: 'Alex Rivera',
  handle: '@alexrivera',
  tier: 'gold',
  referralCode: 'ALEXR20',
  totalEarnings: 12450,
  pendingPayout: 2340,
  totalReferrals: 47,
  conversionRate: 4.2,
  stats: {
    clicks: 1120,
    orders: 47,
    revenue: 62250,
  },
}

const RECENT_REFERRALS = [
  { id: 'ref_001', date: '2024-12-20', order: 'ORD-8471', amount: 3200, commission: 640, status: 'paid' },
  { id: 'ref_002', date: '2024-12-18', order: 'ORD-8456', amount: 1800, commission: 360, status: 'pending' },
  { id: 'ref_003', date: '2024-12-15', order: 'ORD-8412', amount: 4500, commission: 900, status: 'pending' },
  { id: 'ref_004', date: '2024-12-12', order: 'ORD-8389', amount: 2100, commission: 420, status: 'paid' },
]

export default function InfluencerPortal() {
  const [copied, setCopied] = useState(false)
  const influencer = DEMO_INFLUENCER
  const commissionRate = INFLUENCER_COMMISSIONS[influencer.tier]

  const copyReferralLink = () => {
    navigator.clipboard.writeText(`https://guccix.ai/r/${influencer.referralCode}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gucci-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="impact-badge mb-4">Influencer Program</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Earn While You Share
            </h1>
            <p className="text-xl text-gray-400 mb-8">
              Join the GucciX creator network. Earn up to 25% commission on every sale.
              Get exclusive content, early access, and be part of our impact story.
            </p>
            <div className="flex gap-4">
              <Link href="/account/signup?type=influencer" className="btn-impact">
                Apply Now
              </Link>
              <button className="btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-gucci-black">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="card">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="w-5 h-5 text-gucci-gold" />
              <span className="text-sm text-gray-500">Total Earnings</span>
            </div>
            <div className="text-3xl font-bold">
              {formatPrice(influencer.totalEarnings)}
            </div>
          </div>
          <div className="card">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-5 h-5 text-impact-orange" />
              <span className="text-sm text-gray-500">Total Referrals</span>
            </div>
            <div className="text-3xl font-bold">{influencer.totalReferrals}</div>
          </div>
          <div className="card">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-gucci-green" />
              <span className="text-sm text-gray-500">Conversion Rate</span>
            </div>
            <div className="text-3xl font-bold">{influencer.conversionRate}%</div>
          </div>
          <div className="card bg-impact-orange/10 border-impact-orange/20">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="w-5 h-5 text-impact-orange" />
              <span className="text-sm text-impact-orange">Pending Payout</span>
            </div>
            <div className="text-3xl font-bold text-impact-orange">
              {formatPrice(influencer.pendingPayout)}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Referral Link */}
            <div className="card">
              <h2 className="font-bold mb-4">Your Referral Link</h2>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  readOnly
                  value={`https://guccix.ai/r/${influencer.referralCode}`}
                  className="input-field flex-1 bg-gray-50"
                />
                <button
                  onClick={copyReferralLink}
                  className="btn-primary flex items-center gap-2"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-[#E4405F] text-white text-sm rounded">
                  <Instagram className="w-4 h-4" />
                  Share on Instagram
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#1DA1F2] text-white text-sm rounded">
                  <Twitter className="w-4 h-4" />
                  Share on Twitter
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#FF0000] text-white text-sm rounded">
                  <Youtube className="w-4 h-4" />
                  Share on YouTube
                </button>
              </div>
            </div>

            {/* Recent Referrals */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold">Recent Referrals</h2>
                <Link href="/influencer/referrals" className="text-sm text-impact-orange hover:underline">
                  View All →
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 text-sm font-medium text-gray-500">Date</th>
                      <th className="text-left py-3 text-sm font-medium text-gray-500">Order</th>
                      <th className="text-left py-3 text-sm font-medium text-gray-500">Amount</th>
                      <th className="text-left py-3 text-sm font-medium text-gray-500">Commission</th>
                      <th className="text-left py-3 text-sm font-medium text-gray-500">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RECENT_REFERRALS.map((ref) => (
                      <tr key={ref.id} className="border-b last:border-0">
                        <td className="py-3 text-sm">{ref.date}</td>
                        <td className="py-3 text-sm font-medium">{ref.order}</td>
                        <td className="py-3 text-sm">{formatPrice(ref.amount)}</td>
                        <td className="py-3 text-sm font-medium text-gucci-green">
                          +{formatPrice(ref.commission)}
                        </td>
                        <td className="py-3">
                          <span className={`text-xs px-2 py-1 rounded ${
                            ref.status === 'paid'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {ref.status.charAt(0).toUpperCase() + ref.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Performance Chart Placeholder */}
            <div className="card">
              <h2 className="font-bold mb-4">Performance</h2>
              <div className="h-64 bg-gray-100 flex items-center justify-center">
                <span className="text-gray-400">Performance chart placeholder</span>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tier Status */}
            <div className="card">
              <h3 className="font-bold mb-4">Your Tier</h3>
              <div className="text-center p-6 bg-gradient-to-br from-gucci-gold/20 to-gucci-gold/5 rounded">
                <span className="text-3xl font-bold text-gucci-gold capitalize">
                  {influencer.tier}
                </span>
                <p className="text-sm text-gray-600 mt-2">
                  {(commissionRate * 100).toFixed(0)}% Commission Rate
                </p>
              </div>
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-gray-500">
                  Earn 5 more referrals this month to reach Platinum tier (25% commission).
                </p>
              </div>
            </div>

            {/* Content Kit */}
            <div className="card">
              <h3 className="font-bold mb-4">Content Kit</h3>
              <p className="text-sm text-gray-600 mb-4">
                Download approved photos, videos, and copy for your content.
              </p>
              <div className="space-y-2">
                <Link
                  href="/influencer/content/photos"
                  className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <span className="text-sm font-medium">Product Photos</span>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </Link>
                <Link
                  href="/influencer/content/videos"
                  className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <span className="text-sm font-medium">Video Clips</span>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </Link>
                <Link
                  href="/influencer/content/copy"
                  className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <span className="text-sm font-medium">Approved Copy</span>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </Link>
                <Link
                  href="/influencer/content/impact"
                  className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <span className="text-sm font-medium">Impact Stories</span>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </Link>
              </div>
            </div>

            {/* Payout Settings */}
            <div className="card">
              <h3 className="font-bold mb-4">Payout Settings</h3>
              <p className="text-sm text-gray-600 mb-4">
                Next payout: <strong>January 1, 2025</strong>
              </p>
              <Link href="/influencer/settings" className="btn-secondary w-full text-center">
                Manage Payouts
              </Link>
            </div>

            {/* Need Help */}
            <div className="card bg-gucci-black text-white">
              <h3 className="font-bold mb-2">Need Help?</h3>
              <p className="text-sm text-gray-400 mb-4">
                Questions about the program? We&apos;re here to help.
              </p>
              <Link
                href="/contact?subject=influencer"
                className="btn-impact w-full text-center"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Commission Tiers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-12">Commission Tiers</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {Object.entries(INFLUENCER_COMMISSIONS).map(([tier, rate]) => (
              <div
                key={tier}
                className={`card text-center ${
                  tier === 'gold' ? 'border-2 border-gucci-gold' : ''
                }`}
              >
                <h3 className="text-xl font-bold capitalize mb-2">{tier}</h3>
                <div className="text-4xl font-bold text-gucci-gold mb-4">
                  {(rate * 100).toFixed(0)}%
                </div>
                <p className="text-sm text-gray-600">
                  {tier === 'bronze' && '0-10 referrals/month'}
                  {tier === 'silver' && '11-25 referrals/month'}
                  {tier === 'gold' && '26-50 referrals/month'}
                  {tier === 'platinum' && '50+ referrals/month'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
