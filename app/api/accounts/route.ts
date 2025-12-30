import { NextRequest, NextResponse } from 'next/server'
import type { Account, AccountType } from '@/lib/supabase'

// Mock accounts for demo
const MOCK_ACCOUNTS: Account[] = []

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  const id = searchParams.get('id')
  const email = searchParams.get('email')
  const accountType = searchParams.get('type')

  if (id) {
    const account = MOCK_ACCOUNTS.find(a => a.id === id)
    if (!account) {
      return NextResponse.json(
        { success: false, error: 'Account not found' },
        { status: 404 }
      )
    }
    return NextResponse.json({ success: true, data: account })
  }

  let accounts = [...MOCK_ACCOUNTS]

  if (email) {
    accounts = accounts.filter(a => a.email === email)
  }

  if (accountType) {
    accounts = accounts.filter(a => a.account_type === accountType)
  }

  return NextResponse.json({
    success: true,
    data: accounts,
    meta: { total: accounts.length },
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const required = ['email', 'company_name', 'account_type']
    for (const field of required) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    // Validate account type
    const validTypes: AccountType[] = ['retailer', 'corporate', 'influencer', 'dropshipper']
    if (!validTypes.includes(body.account_type)) {
      return NextResponse.json(
        { success: false, error: 'Invalid account type' },
        { status: 400 }
      )
    }

    // Check for existing account
    const existing = MOCK_ACCOUNTS.find(a => a.email === body.email)
    if (existing) {
      return NextResponse.json(
        { success: false, error: 'Account with this email already exists' },
        { status: 409 }
      )
    }

    // Generate referral code for influencers
    const referralCode = body.account_type === 'influencer'
      ? `${body.company_name.replace(/\s+/g, '').toUpperCase().slice(0, 8)}${Math.floor(Math.random() * 100)}`
      : undefined

    const newAccount: Account = {
      id: `acc_${Date.now()}`,
      email: body.email,
      company_name: body.company_name,
      account_type: body.account_type,
      tier: 'bronze', // All accounts start at bronze
      referral_code: referralCode,
      commission_rate: body.account_type === 'influencer' ? 0.15 : undefined,
      created_at: new Date().toISOString(),
      metadata: body.metadata || {},
    }

    // In production, save to database and create Stripe customer
    MOCK_ACCOUNTS.push(newAccount)

    return NextResponse.json({
      success: true,
      data: newAccount,
      message: 'Account created successfully. Pending approval.',
    }, { status: 201 })
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request body' },
      { status: 400 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()

    if (!body.id) {
      return NextResponse.json(
        { success: false, error: 'Account ID is required' },
        { status: 400 }
      )
    }

    const accountIndex = MOCK_ACCOUNTS.findIndex(a => a.id === body.id)
    if (accountIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Account not found' },
        { status: 404 }
      )
    }

    // Update allowed fields
    const allowedUpdates = ['company_name', 'tier', 'metadata']
    const updates: Partial<Account> = {}

    for (const field of allowedUpdates) {
      if (body[field] !== undefined) {
        (updates as Record<string, unknown>)[field] = body[field]
      }
    }

    MOCK_ACCOUNTS[accountIndex] = {
      ...MOCK_ACCOUNTS[accountIndex],
      ...updates,
    }

    return NextResponse.json({
      success: true,
      data: MOCK_ACCOUNTS[accountIndex],
    })
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request body' },
      { status: 400 }
    )
  }
}
