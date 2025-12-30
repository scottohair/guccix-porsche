import { NextRequest, NextResponse } from 'next/server'
import { calculateInfluencerCommission, INFLUENCER_COMMISSIONS } from '@/lib/pricing'

interface Referral {
  id: string
  influencer_id: string
  order_id: string
  order_total: number
  commission: number
  status: 'pending' | 'paid' | 'cancelled'
  created_at: string
  paid_at?: string
}

// Mock referrals for demo
const MOCK_REFERRALS: Referral[] = []

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  const influencerId = searchParams.get('influencerId')
  const status = searchParams.get('status')
  const limit = parseInt(searchParams.get('limit') || '50')
  const offset = parseInt(searchParams.get('offset') || '0')

  let referrals = [...MOCK_REFERRALS]

  if (influencerId) {
    referrals = referrals.filter(r => r.influencer_id === influencerId)
  }

  if (status) {
    referrals = referrals.filter(r => r.status === status)
  }

  // Sort by date (newest first)
  referrals.sort((a, b) =>
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )

  // Calculate totals
  const totalEarnings = referrals
    .filter(r => r.status === 'paid')
    .reduce((sum, r) => sum + r.commission, 0)

  const pendingPayout = referrals
    .filter(r => r.status === 'pending')
    .reduce((sum, r) => sum + r.commission, 0)

  // Pagination
  const total = referrals.length
  referrals = referrals.slice(offset, offset + limit)

  return NextResponse.json({
    success: true,
    data: referrals,
    meta: {
      total,
      limit,
      offset,
      hasMore: offset + referrals.length < total,
      totalEarnings,
      pendingPayout,
    },
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.referral_code || !body.order_id || !body.order_total) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // In production, look up influencer by referral code
    // For demo, use a mock influencer
    const influencerId = `inf_${body.referral_code}`
    const tier = 'gold' // Would be looked up from influencer account

    const commission = calculateInfluencerCommission(body.order_total, tier)

    const newReferral: Referral = {
      id: `ref_${Date.now()}`,
      influencer_id: influencerId,
      order_id: body.order_id,
      order_total: body.order_total,
      commission,
      status: 'pending',
      created_at: new Date().toISOString(),
    }

    MOCK_REFERRALS.push(newReferral)

    return NextResponse.json({
      success: true,
      data: newReferral,
      message: `Commission of $${commission} recorded for influencer`,
    }, { status: 201 })
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request body' },
      { status: 400 }
    )
  }
}

// Endpoint to process payouts
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()

    if (!body.influencer_id) {
      return NextResponse.json(
        { success: false, error: 'Influencer ID is required' },
        { status: 400 }
      )
    }

    // Find all pending referrals for this influencer
    const pendingReferrals = MOCK_REFERRALS.filter(
      r => r.influencer_id === body.influencer_id && r.status === 'pending'
    )

    if (pendingReferrals.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No pending referrals to process' },
        { status: 400 }
      )
    }

    const totalPayout = pendingReferrals.reduce((sum, r) => sum + r.commission, 0)

    // Mark all as paid
    pendingReferrals.forEach(r => {
      r.status = 'paid'
      r.paid_at = new Date().toISOString()
    })

    // In production, trigger Stripe transfer here

    return NextResponse.json({
      success: true,
      data: {
        referrals_processed: pendingReferrals.length,
        total_payout: totalPayout,
      },
      message: `Payout of $${totalPayout} initiated`,
    })
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request body' },
      { status: 400 }
    )
  }
}
