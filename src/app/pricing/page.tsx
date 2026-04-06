import type { Metadata } from 'next'
import PricingPageClient from './PricingPageClient'

export const metadata: Metadata = {
  title: 'Pricing - Instant Reels & Event Content Packages',
  description: 'Transparent pricing for instant event content creation. Wedding collections starting at ₹10,000, hourly plans at ₹1,999, and corporate packages at ₹6,000. Same-day delivery guaranteed.',
  keywords: ['Editara pricing', 'wedding video cost', 'event content pricing India', 'instant reel rates', 'videographer Hyderabad price', 'corporate video packages'],
  openGraph: {
    title: 'Editara Pricing - Instant Reels & Event Content Packages',
    description: 'Professional event content with transparent pricing. Wedding collections from ₹10,000, hourly plans at ₹1,999. Same-day delivery.',
    url: 'https://editara.co/pricing',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Editara Pricing' }],
  },
  alternates: {
    canonical: 'https://editara.co/pricing',
  },
}

export default function PricingPage() {
  return <PricingPageClient />
}
