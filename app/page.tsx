import Link from 'next/link'
import { ArrowRight, Gauge, Settings, Palette, Layers, Car, Zap, Shield, Wrench } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import ImpactCounter from '@/components/ImpactCounter'
import { getFeaturedProducts, COLLECTIONS } from '@/lib/products'

export default function HomePage() {
  const featuredProducts = getFeaturedProducts(4)

  return (
    <>
      {/* Hero Section - Porsche Performance Style */}
      <section className="relative min-h-screen flex items-center bg-porsche-black">
        {/* Racing Stripe */}
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-32 bg-gradient-to-b from-porsche-red/20 via-porsche-red to-porsche-red/20 opacity-30" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              {/* Performance Badge */}
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-porsche-red rounded-full flex items-center justify-center">
                  <Gauge className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-porsche-silver text-sm font-display uppercase tracking-widest block">
                    PERFORMANCE LUXURY
                  </span>
                  <span className="text-porsche-red text-xs font-display uppercase tracking-widest">
                    Engineered in Germany × Crafted in Italy
                  </span>
                </div>
              </div>

              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-4 tracking-tight">
                GUCCI × PORSCHE
              </h1>
              <h2 className="text-2xl md:text-3xl font-display text-porsche-silver mb-6">
                Advanced Textile Customization
              </h2>

              <p className="text-xl text-porsche-silver/70 mb-10 leading-relaxed max-w-xl">
                Configure your perfect garment with Porsche-grade precision.
                Racing-inspired materials, custom stitching, personalized details.
                Your vision, engineered to perfection.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/configurator" className="bg-porsche-red text-white px-10 py-4 text-sm uppercase tracking-widest font-display font-bold hover:bg-red-700 transition-colors inline-flex items-center justify-center gap-3">
                  <Settings className="w-5 h-5" />
                  Open Configurator
                </Link>
                <Link href="/products" className="bg-transparent text-porsche-silver px-10 py-4 text-sm uppercase tracking-widest font-display border-2 border-porsche-silver hover:bg-porsche-silver hover:text-porsche-black transition-colors inline-flex items-center justify-center">
                  View Collection
                </Link>
              </div>

              {/* Performance Specs */}
              <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-porsche-gray">
                <div>
                  <div className="text-3xl font-display font-bold text-white">718+</div>
                  <div className="text-xs text-porsche-silver uppercase tracking-wide">Customizations</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-white">911</div>
                  <div className="text-xs text-porsche-silver uppercase tracking-wide">Exclusive Colors</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-white">GT3</div>
                  <div className="text-xs text-porsche-silver uppercase tracking-wide">Performance Line</div>
                </div>
              </div>
            </div>

            {/* Configurator Preview */}
            <div className="relative">
              <div className="aspect-square bg-porsche-gray/20 border-2 border-porsche-gray p-8">
                <div className="w-full h-full border-2 border-dashed border-porsche-silver/30 flex items-center justify-center">
                  <div className="text-center">
                    <Settings className="w-24 h-24 text-porsche-red mx-auto mb-6 animate-spin-slow" style={{ animationDuration: '8s' }} />
                    <span className="text-porsche-silver font-display text-lg uppercase tracking-widest">
                      Textile Configurator
                    </span>
                    <div className="flex justify-center gap-2 mt-4">
                      {['#D5001C', '#1B5E20', '#6CACE4', '#1A1A1A', '#C0C0C0'].map((color, i) => (
                        <div
                          key={i}
                          className="w-6 h-6 rounded-full border border-white/20"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {/* Corner accents */}
              <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-porsche-red" />
              <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-porsche-red" />
              <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-porsche-red" />
              <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-porsche-red" />
            </div>
          </div>
        </div>
      </section>

      {/* Customization Options */}
      <section className="py-24 bg-porsche-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-porsche-red font-display text-sm uppercase tracking-widest">PERSONALIZATION</span>
            <h2 className="text-4xl font-display font-bold text-porsche-black mt-4 mb-4">
              Advanced Textile Customization
            </h2>
            <p className="text-porsche-gray max-w-2xl mx-auto">
              Configure every detail with Porsche-level precision.
              From thread color to stitching pattern, your garment is uniquely yours.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Palette, title: 'Color Lab', desc: 'PTS-inspired 911 exclusive colors', options: '147 options' },
              { icon: Layers, title: 'Materials', desc: 'Racing leather, Alcantara, carbon weave', options: '32 options' },
              { icon: Wrench, title: 'Stitching', desc: 'Contrast thread, pattern, technique', options: '56 options' },
              { icon: Shield, title: 'Monogram', desc: 'Initials, numbering, custom patches', options: 'Unlimited' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 border-2 border-transparent hover:border-porsche-red transition-colors group">
                <item.icon className="w-12 h-12 text-porsche-red mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-display font-bold text-porsche-black mb-2">{item.title}</h3>
                <p className="text-porsche-gray text-sm mb-4">{item.desc}</p>
                <span className="text-porsche-red font-display text-sm">{item.options}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Racing Liveries */}
      <section className="py-24 bg-porsche-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-porsche-red font-display text-sm uppercase tracking-widest">HERITAGE COLLECTION</span>
            <h2 className="text-4xl font-display font-bold text-white mt-4 mb-4">
              Legendary Racing Liveries
            </h2>
            <p className="text-porsche-silver max-w-2xl mx-auto">
              Translate iconic motorsport designs into wearable luxury.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Gulf Edition', colors: ['#6CACE4', '#FF6600', '#1A1A1A'], desc: 'The legendary blue and orange' },
              { name: 'Martini Racing', colors: ['#FFFFFF', '#002B7F', '#E53935'], desc: 'Classic Italian stripes' },
              { name: 'Pink Pig', colors: ['#FFB6C1', '#1A1A1A', '#FFFFFF'], desc: 'Le Mans 2018 tribute' },
            ].map((livery, i) => (
              <Link key={i} href="/products" className="group bg-porsche-gray/20 p-6 border border-porsche-gray hover:border-porsche-red transition-colors">
                <div className="flex gap-2 mb-4">
                  {livery.colors.map((color, j) => (
                    <div key={j} className="flex-1 h-8 rounded" style={{ backgroundColor: color }} />
                  ))}
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-2">{livery.name}</h3>
                <p className="text-porsche-silver text-sm mb-4">{livery.desc}</p>
                <span className="text-porsche-red font-display text-sm inline-flex items-center gap-2 group-hover:gap-4 transition-all">
                  Configure <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* B2B Section - Dealer/Fleet Style */}
      <section className="py-24 bg-porsche-gray/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-porsche-red font-display text-sm uppercase tracking-widest">B2B PARTNERS</span>
            <h2 className="text-4xl font-display font-bold text-porsche-black mt-4 mb-4">
              Exclusive Dealership Access
            </h2>
            <p className="text-porsche-gray max-w-2xl mx-auto">
              Premium partnerships for Porsche dealerships, automotive retailers, and motorsport organizations.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Car, title: 'Porsche Centers', desc: 'Official dealership program', discount: '40% wholesale' },
              { icon: Gauge, title: 'Racing Teams', desc: 'Motorsport partnerships', discount: 'Custom pricing' },
              { icon: Zap, title: 'Corporate', desc: 'Driver experiences & events', discount: 'Net-60 terms' },
              { icon: Settings, title: 'Tuner Partners', desc: 'Aftermarket collaboration', discount: '25% commission' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 border-2 border-transparent hover:border-porsche-red transition-colors text-center">
                <item.icon className="w-10 h-10 text-porsche-red mx-auto mb-4" />
                <h3 className="text-lg font-display font-bold text-porsche-black mb-2">{item.title}</h3>
                <p className="text-porsche-gray text-sm mb-3">{item.desc}</p>
                <span className="bg-porsche-black text-white text-xs px-3 py-1 font-display uppercase">{item.discount}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/account/signup" className="bg-porsche-red text-white px-10 py-4 text-sm uppercase tracking-widest font-display font-bold hover:bg-red-700 transition-colors inline-flex items-center gap-3">
              Request Dealer Access
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-porsche-red font-display text-sm uppercase tracking-widest">COLLECTION</span>
            <h2 className="text-4xl font-display font-bold text-porsche-black mt-4 mb-4">
              Featured Pieces
            </h2>
            <p className="text-porsche-gray">
              Precision-engineered luxury from the Gucci × Porsche collection
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products" className="text-porsche-red font-display text-sm uppercase tracking-widest hover:text-red-700 transition-colors inline-flex items-center gap-2 border-b-2 border-porsche-red pb-1">
              View Full Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Counter */}
      <ImpactCounter variant="hero" />

      {/* Collections */}
      <section className="py-24 bg-porsche-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-porsche-red font-display text-sm uppercase tracking-widest">SHOP</span>
            <h2 className="text-4xl font-display font-bold text-porsche-black mt-4">
              By Model Line
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(COLLECTIONS).slice(0, 4).map(([key, collection]) => (
              <Link
                key={key}
                href={`/products?collection=${key}`}
                className="group relative aspect-video overflow-hidden bg-porsche-black border-2 border-porsche-gray hover:border-porsche-red transition-colors"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10" />
                <div className="w-full h-full bg-gradient-to-br from-porsche-gray to-porsche-black group-hover:scale-105 transition-transform duration-500" />

                <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                  <h3 className="text-3xl font-display font-bold text-white mb-2">
                    {collection.name}
                  </h3>
                  <p className="text-porsche-silver mb-4">
                    {collection.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-porsche-red font-display text-sm uppercase tracking-widest group-hover:gap-4 transition-all">
                    Configure <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-porsche-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Car className="w-16 h-16 text-porsche-red mx-auto mb-8" />
          <span className="text-porsche-red font-display text-sm uppercase tracking-widest">DRIVING PURPOSE</span>
          <h2 className="text-4xl font-display font-bold text-white mt-4 mb-6">
            Performance with Purpose
          </h2>
          <p className="text-xl text-porsche-silver leading-relaxed mb-12">
            50% of all proceeds fund programs providing clothing, transportation, and
            mobility solutions to those in need. True performance lifts everyone.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: '847+', label: 'Lives Impacted' },
              { num: '$156K', label: 'Donated' },
              { num: '4', label: 'Cities' },
            ].map((stat, i) => (
              <div key={i} className="border-2 border-porsche-gray p-6">
                <div className="text-4xl font-display font-bold text-porsche-red mb-2">{stat.num}</div>
                <div className="text-porsche-silver font-display text-sm uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-porsche-red">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
            Configure Your Vision
          </h2>
          <p className="text-xl text-white/80 mb-12">
            Open the textile configurator and design your perfect Gucci × Porsche piece.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/configurator" className="bg-white text-porsche-red px-12 py-5 text-lg uppercase tracking-widest font-display font-bold hover:bg-porsche-silver transition-colors inline-flex items-center gap-4">
              <Settings className="w-5 h-5" />
              Start Configuring
            </Link>
            <Link href="/account/signup" className="border-2 border-white text-white px-12 py-5 text-lg uppercase tracking-widest font-display font-bold hover:bg-white hover:text-porsche-red transition-colors inline-flex items-center justify-center">
              B2B Access
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
