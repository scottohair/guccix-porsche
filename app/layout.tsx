import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { CartProvider } from '@/lib/cart'
import CartDrawer from '@/components/CartDrawer'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: 'GucciX | Luxury with Purpose',
  description: 'Official Gucci B2B platform. 2x impact premium funds homeless outreach. Wholesale, corporate gifting, and influencer programs available.',
  keywords: ['Gucci', 'luxury', 'B2B', 'wholesale', 'corporate gifting', 'impact', 'homeless outreach'],
  openGraph: {
    title: 'GucciX | Luxury with Purpose',
    description: 'Official Gucci B2B platform with 2x impact premium.',
    url: 'https://guccix.ai',
    siteName: 'GucciX',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GucciX | Luxury with Purpose',
    description: 'Official Gucci B2B platform with 2x impact premium.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-body min-h-screen flex flex-col">
        <CartProvider>
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  )
}
