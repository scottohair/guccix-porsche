import Link from 'next/link'
import { Instagram, Twitter, Linkedin, Youtube } from 'lucide-react'

const footerLinks = {
  shop: [
    { label: 'All Products', href: '/products' },
    { label: 'Street Heat', href: '/products?collection=street-heat' },
    { label: 'Activism Core', href: '/products?collection=activism-core' },
    { label: 'Flex Basics', href: '/products?collection=flex-basics' },
  ],
  business: [
    { label: 'Wholesale', href: '/wholesale' },
    { label: 'Corporate Gifting', href: '/corporate/gifting' },
    { label: 'Influencer Program', href: '/influencer' },
    { label: 'Drop-shipping', href: '/dropship' },
  ],
  impact: [
    { label: 'Our Mission', href: '/impact' },
    { label: 'Stories', href: '/impact/stories' },
    { label: 'Cities', href: '/impact/cities' },
    { label: 'Foundation', href: '/foundation' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Contact', href: '/contact' },
  ],
}

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com/guccix', label: 'Instagram' },
  { icon: Twitter, href: 'https://twitter.com/guccix', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com/company/guccix', label: 'LinkedIn' },
  { icon: Youtube, href: 'https://youtube.com/guccix', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-gucci-black text-white">
      {/* Newsletter */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-display font-bold mb-2">
                Join the Movement
              </h3>
              <p className="text-gray-400">
                Get updates on new drops and impact stories
              </p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-80 px-4 py-3 bg-gray-900 border border-gray-700
                         focus:border-gucci-gold focus:outline-none text-white"
              />
              <button className="bg-impact-orange px-6 py-3 font-medium uppercase
                               tracking-wider hover:bg-orange-600 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4">
              Shop
            </h4>
            <ul className="space-y-2">
              {footerLinks.shop.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-gucci-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4">
              Business
            </h4>
            <ul className="space-y-2">
              {footerLinks.business.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-gucci-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4">
              Impact
            </h4>
            <ul className="space-y-2">
              {footerLinks.impact.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-gucci-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {footerLinks.company.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-gucci-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-display font-bold tracking-tighter">
                GUCCI<span className="text-impact-orange">X</span>
              </span>
              <span className="text-gray-400 text-sm">
                | Luxury with Purpose
              </span>
            </div>

            <div className="flex items-center gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-400 hover:text-gucci-gold transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            <div className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} GucciX. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
