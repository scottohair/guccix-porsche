import Stripe from 'stripe'
import { loadStripe } from '@stripe/stripe-js'

// Lazy initialization for server-side Stripe instance
let stripeInstance: Stripe | null = null

export function getStripeServer(): Stripe {
  if (!stripeInstance) {
    stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: '2025-12-15.clover',
    })
  }
  return stripeInstance
}

// Legacy export for backwards compatibility
export const stripe = {
  get instance() {
    return getStripeServer()
  }
}

// Client-side Stripe promise
let stripePromise: ReturnType<typeof loadStripe> | null = null

export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
  }
  return stripePromise
}

// Create checkout session for B2B orders
export async function createCheckoutSession({
  lineItems,
  customerId,
  successUrl,
  cancelUrl,
  metadata,
}: {
  lineItems: Stripe.Checkout.SessionCreateParams.LineItem[]
  customerId?: string
  successUrl: string
  cancelUrl: string
  metadata?: Record<string, string>
}) {
  const session = await getStripeServer().checkout.sessions.create({
    mode: 'payment',
    customer: customerId,
    line_items: lineItems,
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata,
    invoice_creation: {
      enabled: true,
    },
    payment_method_types: ['card'],
    billing_address_collection: 'required',
    shipping_address_collection: {
      allowed_countries: ['US', 'CA', 'GB', 'DE', 'FR', 'IT', 'ES', 'JP', 'AU'],
    },
  })

  return session
}

// Create invoice for Net-30/Net-60 B2B customers
export async function createB2BInvoice({
  customerId,
  items,
  daysUntilDue = 30,
  metadata,
}: {
  customerId: string
  items: Array<{
    description: string
    amount: number
    quantity: number
  }>
  daysUntilDue?: number
  metadata?: Record<string, string>
}) {
  // Create invoice items
  for (const item of items) {
    await getStripeServer().invoiceItems.create({
      customer: customerId,
      amount: Math.round(item.amount * 100), // Convert to cents
      currency: 'usd',
      description: item.description,
      quantity: item.quantity,
    })
  }

  // Create and finalize invoice
  const invoice = await getStripeServer().invoices.create({
    customer: customerId,
    collection_method: 'send_invoice',
    days_until_due: daysUntilDue,
    metadata,
    auto_advance: true,
  })

  await getStripeServer().invoices.finalizeInvoice(invoice.id)
  await getStripeServer().invoices.sendInvoice(invoice.id)

  return invoice
}

// Create Stripe customer for B2B account
export async function createStripeCustomer({
  email,
  name,
  companyName,
  accountType,
}: {
  email: string
  name: string
  companyName: string
  accountType: string
}) {
  const customer = await getStripeServer().customers.create({
    email,
    name,
    metadata: {
      company_name: companyName,
      account_type: accountType,
    },
  })

  return customer
}

// Get customer's payment methods
export async function getPaymentMethods(customerId: string) {
  const paymentMethods = await getStripeServer().paymentMethods.list({
    customer: customerId,
    type: 'card',
  })

  return paymentMethods.data
}

// Calculate referral commission
export function calculateCommission(
  orderTotal: number,
  commissionRate: number = 0.2
): number {
  return orderTotal * commissionRate
}
