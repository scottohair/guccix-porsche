'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Gift, Users, Calendar, Truck, ChevronRight, Plus, Minus,
  Check, Upload, Building2, CreditCard
} from 'lucide-react'
import { SAMPLE_PRODUCTS } from '@/lib/products'
import { formatPrice, calculateAccountPrice } from '@/lib/pricing'

interface GiftItem {
  productId: string
  quantity: number
  sizes: Record<string, number>
}

interface RecipientGroup {
  name: string
  count: number
  deliveryDate: string
}

export default function CorporateGiftingPage() {
  const [step, setStep] = useState(1)
  const [selectedProducts, setSelectedProducts] = useState<GiftItem[]>([])
  const [recipientGroups, setRecipientGroups] = useState<RecipientGroup[]>([
    { name: 'Executive Team', count: 10, deliveryDate: '' },
  ])
  const [customBranding, setCustomBranding] = useState({
    includeCard: true,
    cardMessage: '',
    customBox: false,
    logoOnBox: false,
  })

  const totalQuantity = selectedProducts.reduce((sum, item) => sum + item.quantity, 0)

  const calculateTotal = () => {
    let total = 0
    selectedProducts.forEach(item => {
      const product = SAMPLE_PRODUCTS.find(p => p.id === item.productId)
      if (product) {
        const pricing = calculateAccountPrice({
          basePrice: product.guccix_price,
          accountType: 'corporate',
          tier: 'silver',
          quantity: item.quantity,
        })
        total += pricing.total
      }
    })
    return total
  }

  const addProduct = (productId: string) => {
    const existing = selectedProducts.find(p => p.productId === productId)
    if (existing) {
      setSelectedProducts(selectedProducts.map(p =>
        p.productId === productId ? { ...p, quantity: p.quantity + 1 } : p
      ))
    } else {
      setSelectedProducts([...selectedProducts, { productId, quantity: 1, sizes: {} }])
    }
  }

  const removeProduct = (productId: string) => {
    setSelectedProducts(selectedProducts.filter(p => p.productId !== productId))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeProduct(productId)
    } else {
      setSelectedProducts(selectedProducts.map(p =>
        p.productId === productId ? { ...p, quantity } : p
      ))
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gucci-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="impact-badge mb-4">Corporate Gifting</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Luxury Gifts That Make an Impact
            </h1>
            <p className="text-xl text-gray-400">
              Impress clients and reward employees with Gucci. Every gift also
              supports our homeless outreach programs.
            </p>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: 'Select Products' },
              { num: 2, label: 'Recipients' },
              { num: 3, label: 'Customize' },
              { num: 4, label: 'Review & Order' },
            ].map((s, i) => (
              <div key={s.num} className="flex items-center">
                <button
                  onClick={() => setStep(s.num)}
                  className={`flex items-center gap-2 ${
                    step >= s.num ? 'text-gucci-black' : 'text-gray-400'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step > s.num
                      ? 'bg-gucci-black text-white'
                      : step === s.num
                      ? 'bg-impact-orange text-white'
                      : 'bg-gray-200'
                  }`}>
                    {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                  </div>
                  <span className="hidden md:inline font-medium">{s.label}</span>
                </button>
                {i < 3 && (
                  <ChevronRight className="w-5 h-5 text-gray-300 mx-4" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Step 1: Select Products */}
            {step === 1 && (
              <div className="card">
                <h2 className="text-xl font-bold mb-6">Select Products</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {SAMPLE_PRODUCTS.slice(0, 6).map(product => {
                    const selected = selectedProducts.find(p => p.productId === product.id)
                    return (
                      <div
                        key={product.id}
                        className={`border p-4 transition-colors ${
                          selected ? 'border-gucci-black' : 'border-gray-200'
                        }`}
                      >
                        <div className="aspect-square bg-gray-100 mb-3 flex items-center justify-center">
                          <span className="text-gray-400 text-sm">Image</span>
                        </div>
                        <h3 className="font-medium text-sm mb-1">{product.name}</h3>
                        <p className="text-sm text-gray-500 mb-2">
                          {formatPrice(product.guccix_price)}
                        </p>
                        {selected ? (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(product.id, selected.quantity - 1)}
                              className="p-1 border border-gray-300 hover:bg-gray-100"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center font-medium">
                              {selected.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(product.id, selected.quantity + 1)}
                              className="p-1 border border-gray-300 hover:bg-gray-100"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => addProduct(product.id)}
                            className="btn-secondary text-xs py-2 w-full"
                          >
                            Add to Order
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
                <div className="mt-6 pt-6 border-t flex justify-between items-center">
                  <span className="text-gray-500">
                    {totalQuantity} items selected
                  </span>
                  <button
                    onClick={() => setStep(2)}
                    className="btn-primary"
                    disabled={selectedProducts.length === 0}
                  >
                    Continue to Recipients
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Recipients */}
            {step === 2 && (
              <div className="card">
                <h2 className="text-xl font-bold mb-6">Recipient Groups</h2>
                <p className="text-gray-600 mb-6">
                  Create groups for different delivery dates or recipient types.
                </p>

                <div className="space-y-4 mb-6">
                  {recipientGroups.map((group, i) => (
                    <div key={i} className="border border-gray-200 p-4">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">
                            Group Name
                          </label>
                          <input
                            type="text"
                            value={group.name}
                            onChange={(e) => {
                              const updated = [...recipientGroups]
                              updated[i].name = e.target.value
                              setRecipientGroups(updated)
                            }}
                            className="input-field"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">
                            Number of Recipients
                          </label>
                          <input
                            type="number"
                            min="1"
                            value={group.count}
                            onChange={(e) => {
                              const updated = [...recipientGroups]
                              updated[i].count = parseInt(e.target.value) || 1
                              setRecipientGroups(updated)
                            }}
                            className="input-field"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">
                            Delivery Date
                          </label>
                          <input
                            type="date"
                            value={group.deliveryDate}
                            onChange={(e) => {
                              const updated = [...recipientGroups]
                              updated[i].deliveryDate = e.target.value
                              setRecipientGroups(updated)
                            }}
                            className="input-field"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setRecipientGroups([
                    ...recipientGroups,
                    { name: `Group ${recipientGroups.length + 1}`, count: 1, deliveryDate: '' }
                  ])}
                  className="btn-secondary flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Another Group
                </button>

                <div className="mt-6 pt-6 border-t">
                  <h3 className="font-medium mb-4">Upload Recipient Addresses</h3>
                  <div className="border-2 border-dashed border-gray-300 p-8 text-center">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-2">
                      Upload a CSV file with recipient addresses
                    </p>
                    <button className="btn-secondary text-sm">
                      Choose File
                    </button>
                    <p className="text-xs text-gray-500 mt-2">
                      <a href="#" className="text-impact-orange hover:underline">
                        Download template
                      </a>
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t flex justify-between">
                  <button onClick={() => setStep(1)} className="btn-secondary">
                    Back
                  </button>
                  <button onClick={() => setStep(3)} className="btn-primary">
                    Continue to Customize
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Customize */}
            {step === 3 && (
              <div className="card">
                <h2 className="text-xl font-bold mb-6">Customize Your Gift</h2>

                <div className="space-y-6">
                  <div className="border border-gray-200 p-4">
                    <label className="flex items-center gap-3 mb-4">
                      <input
                        type="checkbox"
                        checked={customBranding.includeCard}
                        onChange={(e) => setCustomBranding({
                          ...customBranding,
                          includeCard: e.target.checked
                        })}
                        className="w-5 h-5 accent-gucci-black"
                      />
                      <span className="font-medium">Include Gift Card</span>
                    </label>
                    {customBranding.includeCard && (
                      <textarea
                        placeholder="Enter your custom message..."
                        value={customBranding.cardMessage}
                        onChange={(e) => setCustomBranding({
                          ...customBranding,
                          cardMessage: e.target.value
                        })}
                        className="input-field h-32"
                        maxLength={500}
                      />
                    )}
                  </div>

                  <div className="border border-gray-200 p-4">
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={customBranding.customBox}
                        onChange={(e) => setCustomBranding({
                          ...customBranding,
                          customBox: e.target.checked
                        })}
                        className="w-5 h-5 accent-gucci-black"
                      />
                      <div>
                        <span className="font-medium">Premium Gift Box</span>
                        <p className="text-sm text-gray-500">
                          +$25/gift - Luxury presentation box with ribbon
                        </p>
                      </div>
                    </label>
                  </div>

                  <div className="border border-gray-200 p-4">
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={customBranding.logoOnBox}
                        onChange={(e) => setCustomBranding({
                          ...customBranding,
                          logoOnBox: e.target.checked
                        })}
                        className="w-5 h-5 accent-gucci-black"
                      />
                      <div>
                        <span className="font-medium">Add Your Logo</span>
                        <p className="text-sm text-gray-500">
                          +$15/gift - Your company logo on gift box
                        </p>
                      </div>
                    </label>
                    {customBranding.logoOnBox && (
                      <div className="mt-4 border-2 border-dashed border-gray-300 p-4 text-center">
                        <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                        <button className="text-sm text-impact-orange hover:underline">
                          Upload Logo (PNG, SVG)
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t flex justify-between">
                  <button onClick={() => setStep(2)} className="btn-secondary">
                    Back
                  </button>
                  <button onClick={() => setStep(4)} className="btn-primary">
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <div className="card">
                <h2 className="text-xl font-bold mb-6">Review Your Order</h2>

                <div className="space-y-6">
                  {/* Products Summary */}
                  <div>
                    <h3 className="font-medium mb-3">Products</h3>
                    <div className="space-y-2">
                      {selectedProducts.map(item => {
                        const product = SAMPLE_PRODUCTS.find(p => p.id === item.productId)
                        if (!product) return null
                        return (
                          <div key={item.productId} className="flex justify-between py-2 border-b">
                            <span>{product.name} x {item.quantity}</span>
                            <span className="font-medium">
                              {formatPrice(product.guccix_price * item.quantity)}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Recipients Summary */}
                  <div>
                    <h3 className="font-medium mb-3">Recipients</h3>
                    <div className="space-y-2">
                      {recipientGroups.map((group, i) => (
                        <div key={i} className="flex justify-between py-2 border-b">
                          <span>{group.name}</span>
                          <span>{group.count} recipients</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Customization Summary */}
                  <div>
                    <h3 className="font-medium mb-3">Customization</h3>
                    <ul className="space-y-1 text-sm text-gray-600">
                      {customBranding.includeCard && <li>✓ Gift card with custom message</li>}
                      {customBranding.customBox && <li>✓ Premium gift box (+$25/gift)</li>}
                      {customBranding.logoOnBox && <li>✓ Company logo on box (+$15/gift)</li>}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t flex justify-between">
                  <button onClick={() => setStep(3)} className="btn-secondary">
                    Back
                  </button>
                  <Link href="/checkout/corporate" className="btn-primary">
                    Proceed to Checkout
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h3 className="font-bold mb-4">Order Summary</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span>Products ({totalQuantity})</span>
                  <span>{formatPrice(calculateTotal())}</span>
                </div>
                {customBranding.customBox && (
                  <div className="flex justify-between text-sm">
                    <span>Premium Box</span>
                    <span>{formatPrice(25 * totalQuantity)}</span>
                  </div>
                )}
                {customBranding.logoOnBox && (
                  <div className="flex justify-between text-sm">
                    <span>Logo Branding</span>
                    <span>{formatPrice(15 * totalQuantity)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span>Shipping</span>
                  <span className="text-gucci-green">FREE</span>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>
                    {formatPrice(
                      calculateTotal() +
                      (customBranding.customBox ? 25 * totalQuantity : 0) +
                      (customBranding.logoOnBox ? 15 * totalQuantity : 0)
                    )}
                  </span>
                </div>
                <p className="text-xs text-impact-orange mt-2">
                  {formatPrice(calculateTotal() * 0.25)} funds homeless outreach
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Gift className="w-4 h-4" />
                  <span>Gift wrapping included</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Truck className="w-4 h-4" />
                  <span>Free shipping on all orders</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <CreditCard className="w-4 h-4" />
                  <span>Net-30 invoicing available</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Building2 className="w-4 h-4" />
                  <span>Dedicated account manager</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t">
                <p className="text-xs text-gray-500">
                  Need help? <Link href="/contact" className="text-impact-orange hover:underline">
                    Contact our corporate team
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
