import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'
import Stripe from 'stripe'

// Lazy initialization to avoid build-time errors
let stripe: Stripe | null = null

function getStripe(): Stripe {
  if (!stripe) {
    stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: '2025-12-15.clover',
    })
  }
  return stripe
}

function getEndpointSecret(): string {
  return process.env.STRIPE_WEBHOOK_SECRET!
}

export async function POST(request: NextRequest) {
  const body = await request.text()
  const headersList = await headers()
  const signature = headersList.get('stripe-signature')

  if (!signature) {
    return NextResponse.json(
      { error: 'Missing stripe-signature header' },
      { status: 400 }
    )
  }

  let event: Stripe.Event

  try {
    event = getStripe().webhooks.constructEvent(body, signature, getEndpointSecret())
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json(
      { error: 'Invalid signature' },
      { status: 400 }
    )
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      await handleCheckoutComplete(session)
      break
    }

    case 'invoice.paid': {
      const invoice = event.data.object as Stripe.Invoice
      await handleInvoicePaid(invoice)
      break
    }

    case 'invoice.payment_failed': {
      const invoice = event.data.object as Stripe.Invoice
      await handleInvoicePaymentFailed(invoice)
      break
    }

    case 'customer.subscription.created':
    case 'customer.subscription.updated': {
      const subscription = event.data.object as Stripe.Subscription
      await handleSubscriptionChange(subscription)
      break
    }

    case 'customer.subscription.deleted': {
      const subscription = event.data.object as Stripe.Subscription
      await handleSubscriptionCanceled(subscription)
      break
    }

    default:
      console.log(`Unhandled event type: ${event.type}`)
  }

  return NextResponse.json({ received: true })
}

async function handleCheckoutComplete(session: Stripe.Checkout.Session) {
  console.log('Checkout completed:', session.id)

  // In production:
  // 1. Update order status to 'confirmed'
  // 2. Update payment status to 'paid'
  // 3. Trigger fulfillment process
  // 4. Send confirmation email
  // 5. Calculate and record impact allocation

  const orderId = session.metadata?.order_id
  const referralCode = session.metadata?.referral_code

  if (orderId) {
    // Update order in database
    console.log(`Order ${orderId} confirmed`)
  }

  if (referralCode) {
    // Credit influencer commission
    console.log(`Referral credit for code: ${referralCode}`)
  }
}

async function handleInvoicePaid(invoice: Stripe.Invoice) {
  console.log('Invoice paid:', invoice.id)

  // In production:
  // 1. Update order payment status
  // 2. Trigger fulfillment if pending
  // 3. Send receipt email

  const orderId = invoice.metadata?.order_id
  if (orderId) {
    console.log(`Order ${orderId} payment received`)
  }
}

async function handleInvoicePaymentFailed(invoice: Stripe.Invoice) {
  console.log('Invoice payment failed:', invoice.id)

  // In production:
  // 1. Update order payment status to 'overdue'
  // 2. Send payment reminder email
  // 3. Alert account manager

  const customerId = invoice.customer as string
  console.log(`Payment failed for customer: ${customerId}`)
}

async function handleSubscriptionChange(subscription: Stripe.Subscription) {
  console.log('Subscription changed:', subscription.id)

  // In production:
  // 1. Update account tier based on subscription
  // 2. Adjust pricing tier if applicable
}

async function handleSubscriptionCanceled(subscription: Stripe.Subscription) {
  console.log('Subscription canceled:', subscription.id)

  // In production:
  // 1. Downgrade account tier
  // 2. Send win-back email
}
