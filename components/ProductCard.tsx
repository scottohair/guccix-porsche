'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag, Check } from 'lucide-react'
import { useState } from 'react'
import type { Product } from '@/lib/supabase'
import { formatPrice } from '@/lib/pricing'
import { useCart } from '@/lib/cart'

interface ProductCardProps {
  product: Product
  showQuickAdd?: boolean
}

export default function ProductCard({ product, showQuickAdd = true }: ProductCardProps) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product, 1, product.sizes[0], product.colors[0])
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="group relative">
      {/* Image Container */}
      <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden mb-4">
        <Link href={`/products/${product.id}`}>
          <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
            <span className="text-gray-400 text-sm">Product Image</span>
          </div>
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
        </Link>

        {/* Collection Badge */}
        <div className="absolute top-4 left-4">
          <span className="impact-badge">
            {product.collection.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </span>
        </div>

        {/* Wishlist Button */}
        <button
          className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white
                   rounded-full opacity-0 group-hover:opacity-100 transition-all"
          aria-label="Add to wishlist"
        >
          <Heart className="w-5 h-5" />
        </button>

        {/* Quick Add Button */}
        {showQuickAdd && (
          <button
            onClick={handleQuickAdd}
            className={`absolute bottom-4 left-4 right-4 py-3 flex items-center justify-center gap-2
                     opacity-0 group-hover:opacity-100 transition-all
                     ${added
                       ? 'bg-green-600 text-white'
                       : 'bg-gucci-black text-white hover:bg-gucci-gold hover:text-gucci-black'
                     }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                <span className="text-sm uppercase tracking-wider font-medium">Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span className="text-sm uppercase tracking-wider font-medium">Quick Add</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Product Info */}
      <div>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-medium mb-1 group-hover:text-gucci-gold transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mb-2 line-clamp-1">
          {product.description}
        </p>

        {/* Pricing */}
        <div className="flex items-center gap-3">
          <span className="price-guccix">
            {formatPrice(product.guccix_price)}
          </span>
          <span className="price-original">
            Gucci: {formatPrice(product.gucci_price)}
          </span>
        </div>

        {/* Impact Note */}
        <p className="text-xs text-impact-orange mt-2">
          {formatPrice(product.guccix_price * 0.25)} funds homeless outreach
        </p>

        {/* Colors */}
        <div className="flex gap-2 mt-3">
          {product.colors.slice(0, 3).map((color, i) => (
            <div
              key={i}
              className="w-4 h-4 rounded-full border border-gray-300"
              style={{
                background: color.toLowerCase().includes('black') ? '#000' :
                           color.toLowerCase().includes('white') ? '#fff' :
                           color.toLowerCase().includes('red') ? '#C41E3A' :
                           color.toLowerCase().includes('beige') ? '#F5F5DC' :
                           '#ddd'
              }}
              title={color}
            />
          ))}
          {product.colors.length > 3 && (
            <span className="text-xs text-gray-500">
              +{product.colors.length - 3}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
