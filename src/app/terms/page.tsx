import type { Metadata } from 'next'
import TermsPageClient from './TermsPageClient'

export const metadata: Metadata = {
  title: 'Terms & Conditions - Editara Event Content Services',
  description: 'Editara terms and conditions for instant event content creation services. Read our policies on bookings, payments, cancellations, content ownership, and service agreements.',
  keywords: ['Editara terms', 'event content terms', 'video production contract', 'wedding videography terms India'],
  openGraph: {
    title: 'Terms & Conditions - Editara',
    description: 'Terms and conditions for Editara instant event content services.',
    url: 'https://editara.co/terms',
  },
  alternates: {
    canonical: 'https://editara.co/terms',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function TermsPage() {
  return <TermsPageClient />
}
