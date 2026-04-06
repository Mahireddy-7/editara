import type { Metadata } from 'next'
import ServicesPageClient from './ServicesPageClient'

export const metadata: Metadata = {
  title: 'Services - Instant Content for Weddings, Events & Brands',
  description: 'Editara offers instant reel creation for weddings, private events, corporate functions, and content creators. Same-day delivery for all social events, parties, brand launches, and influencer content.',
  keywords: ['wedding videography Hyderabad', 'event content creation', 'corporate video India', 'influencer reel creation', 'instant video delivery', 'party coverage', 'brand content services'],
  openGraph: {
    title: 'Editara Services - Instant Content for Every Occasion',
    description: 'Professional instant reels for weddings, corporate events, parties & creators. Same-day delivery across India.',
    url: 'https://editara.co/services',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Editara Services' }],
  },
  alternates: {
    canonical: 'https://editara.co/services',
  },
}

export default function ServicesPage() {
  return <ServicesPageClient />
}
