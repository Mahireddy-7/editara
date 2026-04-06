import type { Metadata } from 'next'
import RefundPageClient from './RefundPageClient'

export const metadata: Metadata = {
  title: 'Refund Policy - Editara Cancellation & Refund Terms',
  description: 'Editara refund policy outlines cancellation terms, refund eligibility, and the process for requesting refunds. Learn about our 48-hour cancellation policy and service guarantees.',
  keywords: ['Editara refund policy', 'event cancellation terms', 'video production refund', 'wedding videographer cancellation India'],
  openGraph: {
    title: 'Refund Policy - Editara',
    description: 'Cancellation and refund terms for Editara event content services.',
    url: 'https://editara.co/refund',
  },
  alternates: {
    canonical: 'https://editara.co/refund',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RefundPage() {
  return <RefundPageClient />
}
