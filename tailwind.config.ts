import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Porsche-inspired colors
        'porsche-red': '#D5001C',
        'porsche-black': '#1A1A1A',
        'porsche-silver': '#C0C0C0',
        'porsche-gold': '#B5A642',
        'porsche-gray': '#4A4A4A',
        'porsche-white': '#F5F5F5',
        'racing-green': '#1B5E20',
        'gulf-blue': '#6CACE4',
        'martini-red': '#E53935',
        // Gucci accents
        'gucci-gold': '#C9A961',
        'gucci-green': '#006B3F',
        'gucci-black': '#1A1A1A',
        'impact-orange': '#D5001C', // Porsche red as accent
      },
      fontFamily: {
        display: ['Porsche Next', 'DIN', 'Helvetica Neue', 'system-ui', 'sans-serif'],
        body: ['Porsche Next', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'racing-stripe': 'linear-gradient(90deg, transparent 45%, #D5001C 45%, #D5001C 55%, transparent 55%)',
        'carbon-fiber': "url('/carbon-fiber.svg')",
      },
    },
  },
  plugins: [],
}

export default config
