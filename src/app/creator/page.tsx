import type { Metadata } from 'next'
import CreatorPageClient from './CreatorPageClient'

export const metadata: Metadata = {
  title: 'Become a Creator - Join Editara\'s Creator Network',
  description: 'Join Editara as a content creator. Earn money capturing events, creating reels, and delivering instant content. Apply now to become part of India\'s fastest-growing creator network.',
  keywords: ['become content creator India', 'creator jobs Hyderabad', 'videographer opportunities', 'reel creator apply', 'event content creator jobs', 'Editara creator'],
  openGraph: {
    title: 'Become a Editara Creator - Join Our Network',
    description: 'Join India\'s fastest creator network. Earn capturing events & creating reels.',
    url: 'https://editara.co/creator',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Become a Editara Creator' }],
  },
  alternates: {
    canonical: 'https://editara.co/creator',
  },
}

export default function CreatorPage() {
  return <CreatorPageClient />
}
