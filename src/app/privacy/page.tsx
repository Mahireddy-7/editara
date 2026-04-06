import type { Metadata } from 'next'
import PrivacyPageClient from './PrivacyPageClient'

export const metadata: Metadata = {
  title: 'Privacy Policy - Editara Data Protection & Privacy',
  description: 'Editara privacy policy explains how we collect, use, and protect your personal information and event content. Learn about our data security practices and your rights.',
  keywords: ['Editara privacy policy', 'event content privacy', 'video production data protection', 'wedding video privacy India'],
  openGraph: {
    title: 'Privacy Policy - Editara',
    description: 'How Editara collects, uses, and protects your personal information.',
    url: 'https://editara.co/privacy',
  },
  alternates: {
    canonical: 'https://editara.co/privacy',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function PrivacyPage() {
  return <PrivacyPageClient />
}
