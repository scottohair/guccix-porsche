'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, ShoppingBag, User, Search } from 'lucide-react'
import { useCart } from '@/lib/cart'

const navLinks = [
  { href: '/products', label: 'Shop' },
  { href: '/products?collection=street-heat', label: 'Street Heat' },
  { href: '/products?collection=activism-core', label: 'Activism Core' },
  { href: '/impact', label: 'Our Impact' },
  { href: '/corporate', label: 'Corporate' },
  { href: '/influencer', label: 'Influencers' },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const { totalItems, toggleCart } = useCart()

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      {/* Impact Banner */}
      <div className="bg-impact-orange text-white text-center py-2 text-sm">
        <span className="font-medium">LUXURY WITH PURPOSE</span>
        <span className="mx-2">|</span>
        <span>50% of profits fund homeless outreach</span>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-display font-bold tracking-tighter">
              GUCCI<span className="text-impact-orange">X</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm uppercase tracking-wider hover:text-gucci-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-gray-100 transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              href="/account"
              className="p-2 hover:bg-gray-100 transition-colors"
              aria-label="Account"
            >
              <User className="w-5 h-5" />
            </Link>

            <button
              onClick={toggleCart}
              className="p-2 hover:bg-gray-100 transition-colors relative"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-impact-orange text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-gray-100 transition-colors"
              aria-label="Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="pb-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="input-field pr-12"
                autoFocus
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>
        )}

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-100 py-4">
            <div className="flex flex-col gap-4">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm uppercase tracking-wider hover:text-gucci-gold transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-gray-100 pt-4 mt-2">
                <Link
                  href="/account/login"
                  className="btn-primary w-full text-center block"
                  onClick={() => setIsOpen(false)}
                >
                  B2B Login
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
