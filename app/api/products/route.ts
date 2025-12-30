import { NextRequest, NextResponse } from 'next/server'
import { SAMPLE_PRODUCTS, COLLECTIONS } from '@/lib/products'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  const category = searchParams.get('category')
  const collection = searchParams.get('collection')
  const search = searchParams.get('search')
  const minPrice = searchParams.get('minPrice')
  const maxPrice = searchParams.get('maxPrice')
  const sortBy = searchParams.get('sortBy') || 'featured'
  const limit = parseInt(searchParams.get('limit') || '50')
  const offset = parseInt(searchParams.get('offset') || '0')

  let products = [...SAMPLE_PRODUCTS]

  // Filter by category
  if (category && category !== 'all') {
    products = products.filter(p => p.category === category)
  }

  // Filter by collection
  if (collection && collection !== 'all') {
    products = products.filter(p => p.collection === collection)
  }

  // Search
  if (search) {
    const lowerSearch = search.toLowerCase()
    products = products.filter(p =>
      p.name.toLowerCase().includes(lowerSearch) ||
      p.description.toLowerCase().includes(lowerSearch)
    )
  }

  // Price range
  if (minPrice) {
    products = products.filter(p => p.guccix_price >= parseFloat(minPrice))
  }
  if (maxPrice) {
    products = products.filter(p => p.guccix_price <= parseFloat(maxPrice))
  }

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
    case 'name':
      products.sort((a, b) => a.name.localeCompare(b.name))
      break
  }

  // Pagination
  const total = products.length
  products = products.slice(offset, offset + limit)

  return NextResponse.json({
    success: true,
    data: products,
    meta: {
      total,
      limit,
      offset,
      hasMore: offset + products.length < total,
    },
  })
}

export async function POST(request: NextRequest) {
  // In production, this would add a new product
  // For now, return a mock response
  try {
    const body = await request.json()

    // Validate required fields
    const required = ['name', 'gucci_price', 'category']
    for (const field of required) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    // Mock product creation
    const newProduct = {
      id: `prod_${Date.now()}`,
      gucci_id: body.gucci_id || `GG-${Date.now()}`,
      name: body.name,
      description: body.description || '',
      category: body.category,
      gucci_price: body.gucci_price,
      guccix_price: body.gucci_price * 2, // 2x markup
      images: body.images || [],
      sizes: body.sizes || [],
      colors: body.colors || [],
      inventory: body.inventory || 0,
      collection: body.collection || 'signature',
      active: body.active !== false,
      created_at: new Date().toISOString(),
    }

    return NextResponse.json({
      success: true,
      data: newProduct,
    }, { status: 201 })
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request body' },
      { status: 400 }
    )
  }
}
