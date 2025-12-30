'use client'

import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Filter, Grid, List, SlidersHorizontal } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import { SAMPLE_PRODUCTS, COLLECTIONS } from '@/lib/products'
import { formatPrice } from '@/lib/pricing'

const CATEGORIES = ['all', 'outerwear', 'tops', 'footwear', 'bags', 'accessories']
const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest' },
]

function ProductsContent() {
  const searchParams = useSearchParams()
  const collectionParam = searchParams.get('collection')

  const [category, setCategory] = useState('all')
  const [collection, setCollection] = useState(collectionParam || 'all')
  const [sortBy, setSortBy] = useState('featured')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(false)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000])

  const filteredProducts = useMemo(() => {
    let products = [...SAMPLE_PRODUCTS]

    // Filter by category
    if (category !== 'all') {
      products = products.filter(p => p.category === category)
    }

    // Filter by collection
    if (collection !== 'all') {
      products = products.filter(p => p.collection === collection)
    }

    // Filter by price range
    products = products.filter(
      p => p.guccix_price >= priceRange[0] && p.guccix_price <= priceRange[1]
    )

    // Sort
    switch (sortBy) {
      case 'price-asc':
        products.sort((a, b) => a.guccix_price - b.guccix_price)
        break
      case 'price-desc':
        products.sort((a, b) => b.guccix_price - a.guccix_price)
        break
      case 'newest':
        products.sort((a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        )
        break
    }

    return products
  }, [category, collection, sortBy, priceRange])

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <div className="bg-gucci-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            {collection !== 'all' && COLLECTIONS[collection as keyof typeof COLLECTIONS]
              ? COLLECTIONS[collection as keyof typeof COLLECTIONS].name
              : 'All Products'}
          </h1>
          <p className="text-gray-400 max-w-2xl">
            {collection !== 'all' && COLLECTIONS[collection as keyof typeof COLLECTIONS]
              ? COLLECTIONS[collection as keyof typeof COLLECTIONS].description
              : 'Browse our full catalog of Gucci products with the 2x impact premium.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 hover:border-gucci-black transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="text-sm">Filters</span>
            </button>

            <span className="text-sm text-gray-500">
              {filteredProducts.length} products
            </span>
          </div>

          <div className="flex items-center gap-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 focus:border-gucci-black outline-none text-sm"
            >
              {SORT_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <div className="flex border border-gray-300">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-gucci-black text-white' : ''}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-gucci-black text-white' : ''}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="w-64 flex-shrink-0">
              <div className="sticky top-24 space-y-6">
                {/* Category Filter */}
                <div>
                  <h3 className="font-bold mb-3">Category</h3>
                  <div className="space-y-2">
                    {CATEGORIES.map(cat => (
                      <label key={cat} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          checked={category === cat}
                          onChange={() => setCategory(cat)}
                          className="accent-gucci-black"
                        />
                        <span className="text-sm capitalize">
                          {cat === 'all' ? 'All Categories' : cat}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Collection Filter */}
                <div>
                  <h3 className="font-bold mb-3">Collection</h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="collection"
                        checked={collection === 'all'}
                        onChange={() => setCollection('all')}
                        className="accent-gucci-black"
                      />
                      <span className="text-sm">All Collections</span>
                    </label>
                    {Object.entries(COLLECTIONS).map(([key, col]) => (
                      <label key={key} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="collection"
                          checked={collection === key}
                          onChange={() => setCollection(key)}
                          className="accent-gucci-black"
                        />
                        <span className="text-sm">{col.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="font-bold mb-3">Price Range</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                        className="w-24 px-2 py-1 border border-gray-300 text-sm"
                        placeholder="Min"
                      />
                      <span>-</span>
                      <input
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="w-24 px-2 py-1 border border-gray-300 text-sm"
                        placeholder="Max"
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>{formatPrice(priceRange[0])}</span>
                      <span>{formatPrice(priceRange[1])}</span>
                    </div>
                  </div>
                </div>

                {/* Clear Filters */}
                <button
                  onClick={() => {
                    setCategory('all')
                    setCollection('all')
                    setPriceRange([0, 10000])
                  }}
                  className="text-sm text-impact-orange hover:underline"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          )}

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <Filter className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">No products found</h3>
                <p className="text-gray-500 mb-4">
                  Try adjusting your filters to find what you&apos;re looking for.
                </p>
                <button
                  onClick={() => {
                    setCategory('all')
                    setCollection('all')
                    setPriceRange([0, 10000])
                  }}
                  className="btn-secondary"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className={
                viewMode === 'grid'
                  ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-8'
                  : 'space-y-6'
              }>
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ProductsContent />
    </Suspense>
  )
}
