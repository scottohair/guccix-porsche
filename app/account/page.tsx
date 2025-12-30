'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Package, CreditCard, Settings, TrendingUp, Users,
  FileText, Heart, LogOut, ChevronRight, Download
} from 'lucide-react'
import ImpactCounter from '@/components/ImpactCounter'
import { formatPrice } from '@/lib/pricing'

// Demo account data
const DEMO_ACCOUNT = {
  id: 'acc_demo123',
  email: 'partner@company.com',
  company_name: 'Luxury Boutique Co.',
  account_type: 'retailer' as const,
  tier: 'gold',
  referral_code: 'LUXBOUTIQUE20',
  created_at: '2024-01-15',
  stats: {
    totalOrders: 47,
    totalSpend: 284500,
    impactContribution: 71125,
    pendingOrders: 3,
  },
}

const RECENT_ORDERS = [
  {
    id: 'ORD-2024-001',
    date: '2024-12-20',
    items: 12,
    total: 18400,
    status: 'delivered',
  },
  {
    id: 'ORD-2024-002',
    date: '2024-12-18',
    items: 8,
    total: 12200,
    status: 'shipped',
  },
  {
    id: 'ORD-2024-003',
    date: '2024-12-15',
    items: 24,
    total: 36800,
    status: 'processing',
  },
]

const NAV_ITEMS = [
  { icon: Package, label: 'Orders', href: '/account/orders' },
  { icon: CreditCard, label: 'Billing', href: '/account/billing' },
  { icon: TrendingUp, label: 'Analytics', href: '/account/analytics' },
  { icon: Heart, label: 'Impact', href: '/account/impact' },
  { icon: FileText, label: 'Invoices', href: '/account/invoices' },
  { icon: Users, label: 'Team', href: '/account/team' },
  { icon: Settings, label: 'Settings', href: '/account/settings' },
]

export default function AccountDashboard() {
  const account = DEMO_ACCOUNT

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gucci-black text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-display font-bold">{account.company_name}</h1>
              <p className="text-gray-400">{account.email}</p>
            </div>
            <div className="text-right">
              <span className="inline-block bg-gucci-gold text-gucci-black px-3 py-1 text-sm font-bold uppercase">
                {account.tier} Tier
              </span>
              <p className="text-sm text-gray-400 mt-1 capitalize">
                {account.account_type} Account
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="bg-white border border-gray-200 divide-y divide-gray-200">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                >
                  <item.icon className="w-5 h-5 text-gray-400" />
                  <span className="font-medium">{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
                </Link>
              ))}
              <button className="flex items-center gap-3 px-4 py-3 w-full text-left text-red-600 hover:bg-red-50 transition-colors">
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Sign Out</span>
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="card">
                <div className="text-sm text-gray-500 mb-1">Total Orders</div>
                <div className="text-2xl font-bold">{account.stats.totalOrders}</div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-500 mb-1">Total Spend</div>
                <div className="text-2xl font-bold">
                  {formatPrice(account.stats.totalSpend)}
                </div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-500 mb-1">Pending Orders</div>
                <div className="text-2xl font-bold">{account.stats.pendingOrders}</div>
              </div>
              <div className="card bg-impact-orange/10 border-impact-orange/20">
                <div className="text-sm text-impact-orange mb-1">Impact Contribution</div>
                <div className="text-2xl font-bold text-impact-orange">
                  {formatPrice(account.stats.impactContribution)}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h2 className="font-bold mb-4">Quick Actions</h2>
              <div className="flex flex-wrap gap-3">
                <Link href="/products" className="btn-primary">
                  New Order
                </Link>
                <Link href="/corporate/gifting" className="btn-secondary">
                  Corporate Gifting
                </Link>
                <Link href="/account/invoices" className="btn-secondary flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download Invoices
                </Link>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold">Recent Orders</h2>
                <Link href="/account/orders" className="text-sm text-impact-orange hover:underline">
                  View All →
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">
                        Order ID
                      </th>
                      <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">
                        Date
                      </th>
                      <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">
                        Items
                      </th>
                      <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">
                        Total
                      </th>
                      <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {RECENT_ORDERS.map((order) => (
                      <tr key={order.id} className="border-b last:border-0">
                        <td className="py-3 px-2">
                          <Link
                            href={`/account/orders/${order.id}`}
                            className="font-medium hover:text-impact-orange"
                          >
                            {order.id}
                          </Link>
                        </td>
                        <td className="py-3 px-2 text-gray-600">{order.date}</td>
                        <td className="py-3 px-2">{order.items}</td>
                        <td className="py-3 px-2 font-medium">
                          {formatPrice(order.total)}
                        </td>
                        <td className="py-3 px-2">
                          <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${
                            order.status === 'delivered'
                              ? 'bg-green-100 text-green-700'
                              : order.status === 'shipped'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Impact Summary */}
            <ImpactCounter />

            {/* Tier Benefits */}
            <div className="card">
              <h2 className="font-bold mb-4">Your {account.tier.charAt(0).toUpperCase() + account.tier.slice(1)} Tier Benefits</h2>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm">
                  <span className="w-2 h-2 bg-gucci-gold rounded-full" />
                  10% tier discount on all orders
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <span className="w-2 h-2 bg-gucci-gold rounded-full" />
                  Net-30 invoicing available
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <span className="w-2 h-2 bg-gucci-gold rounded-full" />
                  Custom collections access
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <span className="w-2 h-2 bg-gucci-gold rounded-full" />
                  Early access to drops
                </li>
              </ul>
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-gray-500">
                  Spend {formatPrice(100000 - account.stats.totalSpend)} more this quarter to reach Platinum tier.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
