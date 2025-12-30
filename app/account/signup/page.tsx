'use client'

import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Check, ArrowRight, Building2, Users, TrendingUp, Truck } from 'lucide-react'

const ACCOUNT_TYPES = [
  {
    id: 'retailer',
    name: 'Retailer / Wholesale',
    icon: Building2,
    description: 'Boutiques, department stores, and resellers',
    benefits: ['30% wholesale discount', 'Bulk ordering', 'Net-30 available'],
  },
  {
    id: 'corporate',
    name: 'Corporate Gifting',
    icon: Users,
    description: 'Employee gifts, client appreciation, events',
    benefits: ['Volume discounts', 'Custom branding', 'Scheduled delivery'],
  },
  {
    id: 'influencer',
    name: 'Influencer',
    icon: TrendingUp,
    description: 'Content creators with 10K+ followers',
    benefits: ['20% commission', 'Content kits', 'Early access'],
  },
  {
    id: 'dropshipper',
    name: 'Drop-shipper',
    icon: Truck,
    description: 'Zero inventory e-commerce sellers',
    benefits: ['Blind shipping', 'API access', 'Real-time inventory'],
  },
]

function SignupContent() {
  const searchParams = useSearchParams()
  const preselectedType = searchParams.get('type') || ''
  const preselectedTier = searchParams.get('tier') || ''

  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    accountType: preselectedType,
    companyName: '',
    email: '',
    password: '',
    contactName: '',
    phone: '',
    website: '',
    taxId: '',
    address: {
      line1: '',
      line2: '',
      city: '',
      state: '',
      postal: '',
      country: 'US',
    },
    agreeTerms: false,
    agreeMarketing: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would call the API
    console.log('Submitting:', formData)
    setStep(4) // Success step
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {['Account Type', 'Business Info', 'Verification', 'Complete'].map((label, i) => (
              <div key={i} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step > i + 1
                    ? 'bg-gucci-black text-white'
                    : step === i + 1
                    ? 'bg-impact-orange text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {step > i + 1 ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                {i < 3 && (
                  <div className={`w-16 md:w-24 h-0.5 mx-2 ${
                    step > i + 1 ? 'bg-gucci-black' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            {['Account Type', 'Business Info', 'Verification', 'Complete'].map((label, i) => (
              <span key={i} className={step === i + 1 ? 'text-gucci-black font-medium' : ''}>
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 p-8">
          {/* Step 1: Account Type */}
          {step === 1 && (
            <>
              <h1 className="text-2xl font-display font-bold mb-2">
                Choose Your Account Type
              </h1>
              <p className="text-gray-600 mb-8">
                Select the type of B2B partnership that best fits your business.
              </p>

              <div className="grid gap-4">
                {ACCOUNT_TYPES.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => {
                      setFormData({ ...formData, accountType: type.id })
                      setStep(2)
                    }}
                    className={`text-left p-6 border-2 transition-all hover:border-gucci-gold ${
                      formData.accountType === type.id
                        ? 'border-gucci-black'
                        : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                        <type.icon className="w-6 h-6 text-gucci-black" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold mb-1">{type.name}</h3>
                        <p className="text-sm text-gray-600 mb-3">{type.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {type.benefits.map((benefit, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1 text-xs bg-gray-100 px-2 py-1"
                            >
                              <Check className="w-3 h-3 text-gucci-green" />
                              {benefit}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Step 2: Business Info */}
          {step === 2 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
              <h1 className="text-2xl font-display font-bold mb-2">
                Business Information
              </h1>
              <p className="text-gray-600 mb-8">
                Tell us about your business to set up your account.
              </p>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Contact Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Website
                    </label>
                    <input
                      type="url"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="input-field"
                      placeholder="https://"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Tax ID / EIN
                    </label>
                    <input
                      type="text"
                      value={formData.taxId}
                      onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Password *
                  </label>
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="input-field"
                    minLength={8}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Minimum 8 characters
                  </p>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-secondary"
                  >
                    Back
                  </button>
                  <button type="submit" className="btn-primary flex-1">
                    Continue
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Step 3: Verification */}
          {step === 3 && (
            <form onSubmit={handleSubmit}>
              <h1 className="text-2xl font-display font-bold mb-2">
                Verification & Address
              </h1>
              <p className="text-gray-600 mb-8">
                Provide your business address and agree to our terms.
              </p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address.line1}
                    onChange={(e) => setFormData({
                      ...formData,
                      address: { ...formData.address, line1: e.target.value }
                    })}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Address Line 2
                  </label>
                  <input
                    type="text"
                    value={formData.address.line2}
                    onChange={(e) => setFormData({
                      ...formData,
                      address: { ...formData.address, line2: e.target.value }
                    })}
                    className="input-field"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">City *</label>
                    <input
                      type="text"
                      required
                      value={formData.address.city}
                      onChange={(e) => setFormData({
                        ...formData,
                        address: { ...formData.address, city: e.target.value }
                      })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">State *</label>
                    <input
                      type="text"
                      required
                      value={formData.address.state}
                      onChange={(e) => setFormData({
                        ...formData,
                        address: { ...formData.address, state: e.target.value }
                      })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">ZIP *</label>
                    <input
                      type="text"
                      required
                      value={formData.address.postal}
                      onChange={(e) => setFormData({
                        ...formData,
                        address: { ...formData.address, postal: e.target.value }
                      })}
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      required
                      checked={formData.agreeTerms}
                      onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                      className="mt-1 accent-gucci-black"
                    />
                    <span className="text-sm">
                      I agree to the{' '}
                      <Link href="/terms" className="text-impact-orange hover:underline">
                        Terms of Service
                      </Link>{' '}
                      and{' '}
                      <Link href="/privacy" className="text-impact-orange hover:underline">
                        Privacy Policy
                      </Link>
                    </span>
                  </label>

                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={formData.agreeMarketing}
                      onChange={(e) => setFormData({ ...formData, agreeMarketing: e.target.checked })}
                      className="mt-1 accent-gucci-black"
                    />
                    <span className="text-sm text-gray-600">
                      I want to receive updates about new products, impact stories, and B2B offers.
                    </span>
                  </label>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="btn-secondary"
                  >
                    Back
                  </button>
                  <button type="submit" className="btn-primary flex-1">
                    Create Account
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Step 4: Success */}
          {step === 4 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gucci-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-gucci-green" />
              </div>
              <h1 className="text-2xl font-display font-bold mb-2">
                Welcome to GucciX!
              </h1>
              <p className="text-gray-600 mb-8">
                Your B2B account has been created. We&apos;ll review your application
                and activate your account within 24 hours.
              </p>
              <div className="space-y-4">
                <Link href="/account" className="btn-primary inline-flex items-center gap-2">
                  Go to Dashboard
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-sm text-gray-500">
                  Check your email at <strong>{formData.email}</strong> for confirmation.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Already have account */}
        {step < 4 && (
          <p className="text-center mt-6 text-sm text-gray-500">
            Already have an account?{' '}
            <Link href="/account/login" className="text-impact-orange hover:underline">
              Sign in
            </Link>
          </p>
        )}
      </div>
    </div>
  )
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <SignupContent />
    </Suspense>
  )
}
