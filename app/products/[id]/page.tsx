'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import {
  Heart, Share2, ShoppingBag, Truck, Shield, RotateCcw,
  ChevronRight, Minus, Plus, Check
} from 'lucide-react'
import { SAMPLE_PRODUCTS } from '@/lib/products'
import { formatPrice, calculateAccountPrice, calculateImpactAllocation } from '@/lib/pricing'
import ProductCard from '@/components/ProductCard'
import { useCart } from '@/lib/cart'

export default function ProductDetailPage() {
  const params = useParams()
  const productId = params.id as string
  const { addItem } = useCart()

  const product = SAMPLE_PRODUCTS.find(p => p.id === productId)

  const [selectedSize, setSelectedSize] = useState<string>('')
  const [selectedColor, setSelectedColor] = useState<string>('')
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    if (!product) return
    addItem(product, quantity, selectedSize || product.sizes[0], selectedColor || product.colors[0])
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <Link href="/products" className="btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    )
  }

  // Calculate B2B pricing for different account types
  const wholesalePrice = calculateAccountPrice({
    basePrice: product.guccix_price,
    accountType: 'retailer',
    tier: 'gold',
    quantity,
  })

  const corporatePrice = calculateAccountPrice({
    basePrice: product.guccix_price,
    accountType: 'corporate',
    tier: 'silver',
    quantity,
  })

  const impactAmount = calculateImpactAllocation(product.guccix_price * quantity)

  const relatedProducts = SAMPLE_PRODUCTS
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-gucci-black">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <Link href="/products" className="text-gray-500 hover:text-gucci-black">
              Products
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-gucci-black">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 flex items-center justify-center">
              <span className="text-gray-400">Product Image {activeImage + 1}</span>
            </div>
            <div className="flex gap-4">
              {product.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-20 bg-gray-100 flex items-center justify-center
                            border-2 transition-colors ${
                              activeImage === i ? 'border-gucci-black' : 'border-transparent'
                            }`}
                >
                  <span className="text-xs text-gray-400">Img {i + 1}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-6">
              <span className="impact-badge mb-4">
                {product.collection.split('-').map(w =>
                  w.charAt(0).toUpperCase() + w.slice(1)
                ).join(' ')}
              </span>
              <h1 className="text-3xl font-display font-bold mb-2">{product.name}</h1>
              <p className="text-gray-600 mb-4">{product.description}</p>

              {/* Pricing */}
              <div className="flex items-baseline gap-4 mb-2">
                <span className="text-3xl font-bold">{formatPrice(product.guccix_price)}</span>
                <span className="text-gray-400 line-through">
                  Gucci Retail: {formatPrice(product.gucci_price)}
                </span>
              </div>
              <p className="text-impact-orange text-sm">
                {formatPrice(impactAmount)} of your purchase funds homeless outreach
              </p>
            </div>

            {/* Color Selection */}
            <div className="mb-6">
              <label className="block font-medium mb-2">
                Color: <span className="text-gray-500">{selectedColor || 'Select'}</span>
              </label>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border text-sm transition-colors ${
                      selectedColor === color
                        ? 'border-gucci-black bg-gucci-black text-white'
                        : 'border-gray-300 hover:border-gucci-black'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-6">
              <label className="block font-medium mb-2">
                Size: <span className="text-gray-500">{selectedSize || 'Select'}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 border text-sm font-medium transition-colors ${
                      selectedSize === size
                        ? 'border-gucci-black bg-gucci-black text-white'
                        : 'border-gray-300 hover:border-gucci-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <label className="block font-medium mb-2">Quantity</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-300">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-gray-100"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-gray-100"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-sm text-gray-500">
                  {product.inventory} available
                </span>
              </div>
            </div>

            {/* B2B Pricing Preview */}
            <div className="bg-gray-50 p-4 mb-6">
              <h3 className="font-bold mb-3">B2B Pricing</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Wholesale (Gold Tier)</span>
                  <span className="font-medium">
                    {formatPrice(wholesalePrice.unitPrice)}/unit
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Corporate Gifting (Silver Tier)</span>
                  <span className="font-medium">
                    {formatPrice(corporatePrice.unitPrice)}/unit
                  </span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <Link href="/account/signup" className="text-impact-orange hover:underline">
                    Create B2B account for pricing →
                  </Link>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-6">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 font-medium transition-colors ${
                  added
                    ? 'bg-green-600 text-white'
                    : 'bg-gucci-black text-white hover:bg-gucci-gold hover:text-gucci-black'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    Add to Cart
                  </>
                )}
              </button>
              <button className="btn-secondary p-3" aria-label="Add to wishlist">
                <Heart className="w-5 h-5" />
              </button>
              <button className="btn-secondary p-3" aria-label="Share">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Features */}
            <div className="border-t pt-6 space-y-4">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-gucci-gold" />
                <span className="text-sm">Free shipping on orders over $500</span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-gucci-gold" />
                <span className="text-sm">Authentic Gucci guaranteed</span>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="w-5 h-5 text-gucci-gold" />
                <span className="text-sm">30-day return policy</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-impact-orange" />
                <span className="text-sm text-impact-orange">
                  50% of profit funds homeless outreach
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="section-heading mb-8">You May Also Like</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
