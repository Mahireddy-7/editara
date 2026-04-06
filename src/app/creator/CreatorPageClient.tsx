'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function CreatorPageClient() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    experience: '',
    equipment: '',
    portfolio: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Hi Editara! I'd love to join as a creator.

*Name:* ${formData.name}
*Phone:* ${formData.phone}
*City:* ${formData.city}
*Experience:* ${formData.experience}
*Equipment:* ${formData.equipment}
*Portfolio:* ${formData.portfolio}`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/916303128505?text=${encodedMessage}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-to-r from-yellow-500/20 to-cyan-500/20 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors min-h-[44px]">
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            <span className="text-sm sm:text-base">Return Home</span>
          </Link>
          <a href="#" className="flex items-center">
            <img src="/flashlogo.png" alt="Flash Logo" className="h-14 sm:h-16 md:h-20 w-auto object-contain" />
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-2xl mx-auto px-4 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2">
            Join as a <span className="bg-gradient-to-r from-yellow-400 via-cyan-500 to-fuchsia-500 text-transparent bg-clip-text">Creator</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-400 mb-6 sm:mb-8">
            Be part of our network of talented creators and start earning! Complete the form below and we'll reach out shortly.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 bg-white/5 backdrop-blur-lg rounded-3xl p-5 sm:p-6 md:p-8 border border-white/10" aria-label="Creator application form">
            <div>
              <label htmlFor="name" className="block text-gray-300 text-sm font-medium mb-2">Full Name *</label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors text-base min-h-[48px]"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-gray-300 text-sm font-medium mb-2">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors text-base min-h-[48px]"
                placeholder="Enter your phone number"
              />
            </div>

            <div>
              <label htmlFor="city" className="block text-gray-300 text-sm font-medium mb-2">City *</label>
              <input
                type="text"
                id="city"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors text-base min-h-[48px]"
                placeholder="Enter your city"
              />
            </div>

            <div>
              <label htmlFor="experience" className="block text-gray-300 text-sm font-medium mb-2">Experience Level *</label>
              <select
                id="experience"
                required
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-cyan-500 transition-colors appearance-none cursor-pointer text-base min-h-[48px]"
              >
                <option value="" className="bg-gray-900">Select your experience level</option>
                <option value="Beginner (0-1 years)" className="bg-gray-900">Beginner (0-1 years)</option>
                <option value="Intermediate (1-3 years)" className="bg-gray-900">Intermediate (1-3 years)</option>
                <option value="Expert (3+ years)" className="bg-gray-900">Expert (3+ years)</option>
              </select>
            </div>

            <div>
              <label htmlFor="equipment" className="block text-gray-300 text-sm font-medium mb-2">Equipment (iPhone model, gimbal, lights, etc.)</label>
              <input
                type="text"
                id="equipment"
                value={formData.equipment}
                onChange={(e) => setFormData({ ...formData, equipment: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors text-base min-h-[48px]"
                placeholder="e.g., iPhone 14 Pro, gimbal, ring light"
              />
            </div>

            <div>
              <label htmlFor="portfolio" className="block text-gray-300 text-sm font-medium mb-2">Portfolio / Social Media Link</label>
              <input
                type="url"
                id="portfolio"
                value={formData.portfolio}
                onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors text-base min-h-[48px]"
                placeholder="Instagram / YouTube / Portfolio link"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white py-3.5 sm:py-4 rounded-xl font-semibold text-base sm:text-lg flex items-center justify-center gap-2 min-h-[52px]"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Apply via WhatsApp
            </motion.button>

            <p className="text-center text-gray-500 text-sm">
              By submitting, you agree to be contacted via WhatsApp
            </p>
          </form>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 mt-12">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center text-gray-500 text-sm">
          © 2026 Editara. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
