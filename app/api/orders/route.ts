import { NextRequest, NextResponse } from 'next/server'
import { calculateAccountPrice, calculateImpactAllocation } from '@/lib/pricing'
import { SAMPLE_PRODUCTS } from '@/lib/products'
import type { AccountType, Order, OrderItem } from '@/lib/supabase'

// Mock orders for demo
const MOCK_ORDERS: Order[] = []

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  const accountId = searchParams.get('accountId')
  const status = searchParams.get('status')
  const limit = parseInt(searchParams.get('limit') || '50')
  const offset = parseInt(searchParams.get('offset') || '0')

  let orders = [...MOCK_ORDERS]

  // Filter by account
  if (accountId) {
    orders = orders.filter(o => o.account_id === accountId)
  }

  // Filter by status
  if (status) {
    orders = orders.filter(o => o.status === status)
  }

  // Sort by date (newest first)
  orders.sort((a, b) =>
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )

  // Pagination
  const total = orders.length
  orders = orders.slice(offset, offset + limit)

  return NextResponse.json({
    success: true,
    data: orders,
    meta: {
      total,
      limit,
      offset,
      hasMore: offset + orders.length < total,
    },
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.items || !Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Order must contain at least one item' },
        { status: 400 }
      )
    }

    if (!body.shipping_address) {
      return NextResponse.json(
        { success: false, error: 'Shipping address is required' },
        { status: 400 }
      )
    }

    // Calculate order totals
    const accountType: AccountType = body.account_type || 'corporate'
    const tier = body.tier || 'bronze'
    let subtotal = 0
    let totalDiscount = 0

    const orderItems: OrderItem[] = body.items.map((item: {
      product_id: string
      quantity: number
      size: string
      color: string
    }) => {
      const product = SAMPLE_PRODUCTS.find(p => p.id === item.product_id)
      if (!product) {
        throw new Error(`Product not found: ${item.product_id}`)
      }

      const pricing = calculateAccountPrice({
        basePrice: product.guccix_price,
        accountType,
        tier,
        quantity: item.quantity,
      })

      subtotal += pricing.subtotal
      totalDiscount += pricing.discount

      return {
        product_id: item.product_id,
        product_name: product.name,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
        unit_price: pricing.unitPrice,
        total: pricing.total,
      }
    })

    const total = subtotal - totalDiscount
    const impactAllocation = calculateImpactAllocation(total)

    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      account_id: body.account_id || 'guest',
      items: orderItems,
      subtotal,
      discount: totalDiscount,
      total,
      status: 'pending',
      payment_status: 'pending',
      shipping_address: body.shipping_address,
      referral_code: body.referral_code,
      created_at: new Date().toISOString(),
    }

    // In production, save to database
    MOCK_ORDERS.push(newOrder)

    return NextResponse.json({
      success: true,
      data: newOrder,
      meta: {
        impact_allocation: impactAllocation,
        message: `$${impactAllocation} will fund homeless outreach`,
      },
    }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Invalid request' },
      { status: 400 }
    )
  }
}
