import type { Metadata } from 'next'
import AboutPageClient from './AboutPageClient'

export const metadata: Metadata = {
  title: 'About Editara - Our Story & Team',
  description: 'Learn about Editara, India\'s fastest event content service. Meet our founders Naga Pavan and Lokesh Dharamaraj and discover our mission.',
  keywords: ['Editara team', 'Editara founders', 'event content creation India', 'instant reels service'],
}

export default function AboutPage() {
  return <AboutPageClient />
}
