'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  DollarSign, TrendingUp, Calendar, Download, Filter,
  ChevronLeft, ChevronRight, Trophy, Medal, Award
} from 'lucide-react'
import { formatPrice } from '@/lib/pricing'

// Demo earnings data
const EARNINGS_HISTORY = [
  { id: 'e1', date: '2024-12-20', order: 'ORD-8471', customer: 'J***n S.', amount: 3200, commission: 640, status: 'paid' },
  { id: 'e2', date: '2024-12-18', order: 'ORD-8456', customer: 'M***a R.', amount: 1800, commission: 360, status: 'pending' },
  { id: 'e3', date: '2024-12-15', order: 'ORD-8412', customer: 'A***x T.', amount: 4500, commission: 900, status: 'pending' },
  { id: 'e4', date: '2024-12-12', order: 'ORD-8389', customer: 'S***a L.', amount: 2100, commission: 420, status: 'paid' },
  { id: 'e5', date: '2024-12-10', order: 'ORD-8345', customer: 'D***d M.', amount: 5600, commission: 1120, status: 'paid' },
  { id: 'e6', date: '2024-12-08', order: 'ORD-8312', customer: 'E***y K.', amount: 890, commission: 178, status: 'paid' },
  { id: 'e7', date: '2024-12-05', order: 'ORD-8289', customer: 'C***s P.', amount: 3400, commission: 680, status: 'paid' },
  { id: 'e8', date: '2024-12-01', order: 'ORD-8234', customer: 'R***l B.', amount: 2200, commission: 440, status: 'paid' },
]

const MONTHLY_SUMMARY = [
  { month: 'Dec 2024', referrals: 47, revenue: 62250, commission: 12450, payout: 10110 },
  { month: 'Nov 2024', referrals: 38, revenue: 48900, commission: 9780, payout: 9780 },
  { month: 'Oct 2024', referrals: 32, revenue: 41200, commission: 8240, payout: 8240 },
  { month: 'Sep 2024', referrals: 28, revenue: 35600, commission: 7120, payout: 7120 },
]

const LEADERBOARD = [
  { rank: 1, name: 'Jessica M.', handle: '@jessicam', referrals: 156, commission: 45600 },
  { rank: 2, name: 'Tyler K.', handle: '@tylerk', referrals: 134, commission: 38200 },
  { rank: 3, name: 'Sofia R.', handle: '@sofiar', referrals: 112, commission: 31800 },
  { rank: 4, name: 'Alex Rivera', handle: '@alexr', referrals: 98, commission: 28400, isCurrentUser: true },
  { rank: 5, name: 'Marcus T.', handle: '@marcust', referrals: 89, commission: 25100 },
  { rank: 6, name: 'Emma L.', handle: '@emmal', referrals: 76, commission: 21400 },
  { rank: 7, name: 'Jordan P.', handle: '@jordanp', referrals: 68, commission: 19200 },
  { rank: 8, name: 'Olivia S.', handle: '@olivias', referrals: 54, commission: 15300 },
  { rank: 9, name: 'Noah W.', handle: '@noahw', referrals: 47, commission: 13200 },
  { rank: 10, name: 'Ava C.', handle: '@avac', referrals: 42, commission: 11800 },
]

export default function EarningsPage() {
  const [dateFilter, setDateFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const totalEarnings = EARNINGS_HISTORY.reduce((sum, e) => sum + e.commission, 0)
  const pendingEarnings = EARNINGS_HISTORY.filter(e => e.status === 'pending').reduce((sum, e) => sum + e.commission, 0)
  const paidEarnings = EARNINGS_HISTORY.filter(e => e.status === 'paid').reduce((sum, e) => sum + e.commission, 0)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gucci-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/influencer" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-4">
            <ChevronLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-display font-bold mb-2">Earnings & Payouts</h1>
          <p className="text-gray-400">Track your commissions, view history, and manage payouts</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-sm text-gray-500">Total Earnings</span>
            </div>
            <div className="text-3xl font-bold">{formatPrice(totalEarnings)}</div>
          </div>
          <div className="card">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <Calendar className="w-5 h-5 text-yellow-600" />
              </div>
              <span className="text-sm text-gray-500">Pending</span>
            </div>
            <div className="text-3xl font-bold text-yellow-600">{formatPrice(pendingEarnings)}</div>
          </div>
          <div className="card">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gucci-gold/20 rounded-full flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-gucci-gold" />
              </div>
              <span className="text-sm text-gray-500">Paid Out</span>
            </div>
            <div className="text-3xl font-bold text-gucci-gold">{formatPrice(paidEarnings)}</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Monthly Summary */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold">Monthly Summary</h2>
                <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-gucci-black">
                  <Download className="w-4 h-4" />
                  Export CSV
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 text-sm font-medium text-gray-500">Month</th>
                      <th className="text-right py-3 text-sm font-medium text-gray-500">Referrals</th>
                      <th className="text-right py-3 text-sm font-medium text-gray-500">Revenue</th>
                      <th className="text-right py-3 text-sm font-medium text-gray-500">Commission</th>
                      <th className="text-right py-3 text-sm font-medium text-gray-500">Payout</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MONTHLY_SUMMARY.map((month) => (
                      <tr key={month.month} className="border-b last:border-0">
                        <td className="py-4 font-medium">{month.month}</td>
                        <td className="py-4 text-right">{month.referrals}</td>
                        <td className="py-4 text-right">{formatPrice(month.revenue)}</td>
                        <td className="py-4 text-right text-green-600">+{formatPrice(month.commission)}</td>
                        <td className="py-4 text-right">{formatPrice(month.payout)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Transaction History */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold">Transaction History</h2>
                <div className="flex gap-2">
                  <select
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="text-sm border border-gray-300 rounded px-3 py-1"
                  >
                    <option value="all">All Time</option>
                    <option value="month">This Month</option>
                    <option value="week">This Week</option>
                  </select>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="text-sm border border-gray-300 rounded px-3 py-1"
                  >
                    <option value="all">All Status</option>
                    <option value="paid">Paid</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 text-sm font-medium text-gray-500">Date</th>
                      <th className="text-left py-3 text-sm font-medium text-gray-500">Order</th>
                      <th className="text-left py-3 text-sm font-medium text-gray-500">Customer</th>
                      <th className="text-right py-3 text-sm font-medium text-gray-500">Amount</th>
                      <th className="text-right py-3 text-sm font-medium text-gray-500">Commission</th>
                      <th className="text-left py-3 text-sm font-medium text-gray-500">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EARNINGS_HISTORY.map((earning) => (
                      <tr key={earning.id} className="border-b last:border-0">
                        <td className="py-4 text-sm">{earning.date}</td>
                        <td className="py-4 text-sm font-medium">{earning.order}</td>
                        <td className="py-4 text-sm text-gray-500">{earning.customer}</td>
                        <td className="py-4 text-sm text-right">{formatPrice(earning.amount)}</td>
                        <td className="py-4 text-sm text-right font-medium text-green-600">
                          +{formatPrice(earning.commission)}
                        </td>
                        <td className="py-4">
                          <span className={`text-xs px-2 py-1 rounded ${
                            earning.status === 'paid'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {earning.status.charAt(0).toUpperCase() + earning.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t">
                <span className="text-sm text-gray-500">Showing 1-8 of 47 transactions</span>
                <div className="flex gap-2">
                  <button className="p-2 border rounded hover:bg-gray-50">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button className="p-2 border rounded hover:bg-gray-50">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Leaderboard */}
          <div className="space-y-6">
            <div className="card">
              <div className="flex items-center gap-2 mb-6">
                <Trophy className="w-5 h-5 text-gucci-gold" />
                <h2 className="font-bold">Leaderboard</h2>
              </div>
              <p className="text-sm text-gray-500 mb-4">Top earners this month</p>
              <div className="space-y-3">
                {LEADERBOARD.map((user) => (
                  <div
                    key={user.rank}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                      user.isCurrentUser ? 'bg-gucci-gold/10 border border-gucci-gold/30' : 'bg-gray-50'
                    }`}
                  >
                    <div className="w-8 h-8 flex items-center justify-center">
                      {user.rank === 1 ? (
                        <Trophy className="w-6 h-6 text-yellow-500" />
                      ) : user.rank === 2 ? (
                        <Medal className="w-6 h-6 text-gray-400" />
                      ) : user.rank === 3 ? (
                        <Award className="w-6 h-6 text-amber-600" />
                      ) : (
                        <span className="text-lg font-bold text-gray-400">#{user.rank}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">
                        {user.name}
                        {user.isCurrentUser && <span className="text-gucci-gold ml-1">(You)</span>}
                      </div>
                      <div className="text-xs text-gray-500">{user.handle}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-sm">{formatPrice(user.commission)}</div>
                      <div className="text-xs text-gray-500">{user.referrals} refs</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payout Schedule */}
            <div className="card">
              <h3 className="font-bold mb-4">Payout Schedule</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Next payout</span>
                  <span className="font-medium">Jan 1, 2025</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Amount</span>
                  <span className="font-medium text-green-600">{formatPrice(pendingEarnings)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Method</span>
                  <span className="font-medium">Direct Deposit</span>
                </div>
              </div>
              <Link href="/influencer/settings" className="btn-secondary w-full text-center mt-4">
                Manage Payout Settings
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
