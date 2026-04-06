import type { Metadata } from 'next'
import BookingPageClient from './BookingPageClient'

export const metadata: Metadata = {
  title: 'Book Instant Event Content - Weddings, Parties & Corporate',
  description: 'Book Editara for your next event. Fill out our quick booking form for weddings, corporate events, parties, and brand content. Same-day delivery guaranteed.',
  keywords: ['book event videographer', 'wedding booking Hyderabad', 'instant content booking', 'event video scheduling', 'Editara booking'],
  openGraph: {
    title: 'Book Editara - Instant Event Content Creation',
    description: 'Book your event content creator now. Weddings, corporate events, parties - same-day delivery guaranteed.',
    url: 'https://editara.co/booking',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Book Editara' }],
  },
  alternates: {
    canonical: 'https://editara.co/booking',
  },
}

export default function BookingPage() {
  return <BookingPageClient />
}
