'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function BookingPageClient() {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    occasion: '',
    eventDate: '',
    eventLocation: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Construct WhatsApp message
    const message = `Hello Editara! 🎬

I'd like to reserve a session:

*Name:* ${formData.name}
*Mobile:* ${formData.mobile}
*Event Type:* ${formData.occasion}
*Event Date:* ${formData.eventDate}
*Event Location:* ${formData.eventLocation}

Excited to connect with you! ✨`

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message)
    
    // WhatsApp number (without + or spaces)
    const whatsappNumber = '916303128505'
    
    // Open WhatsApp with the message
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-12 sm:py-16 md:py-20">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/20 blur-3xl"
        />
        <motion.div
          animate={{ opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-to-r from-yellow-500/20 to-cyan-500/20 blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl w-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 sm:p-8 md:p-12 border border-white/10 relative overflow-hidden"
      >
        {/* Back Button */}
        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
            aria-label="Back to Home"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            <span>Return Home</span>
          </motion.button>
        </Link>

        {/* Logo */}
        <div className="mb-4 sm:mb-6">
          <Link href="/">
            <img src="/flashlogo.png" alt="Flash Logo" className="h-16 sm:h-20 md:h-24 w-auto object-contain" />
          </Link>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-fuchsia-500/10 rounded-full blur-3xl" aria-hidden="true" />

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 relative z-10">
          {/* Left Side - Content */}
          <div className="space-y-4 sm:space-y-6">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
            >
              Your Event Deserves <span className="font-['Instrument_Serif'] font-normal italic text-cyan-400">Content on Demand</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg sm:text-xl md:text-2xl text-gray-300"
            >
              Let <span className="text-cyan-400 font-semibold">Editara</span> Preserve Your Memories
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="text-sm sm:text-base text-gray-400 leading-relaxed"
            >
              Share your event details and we&apos;ll connect you with the ideal creator. Weddings, corporate gatherings, celebrations—we manage it all with cinematic excellence.
            </motion.p>

            <motion.address
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="not-italic space-y-3 sm:space-y-4 pt-2 sm:pt-4"
            >
              <div className="flex items-center gap-3 sm:gap-4 text-gray-300">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/20 flex items-center justify-center border border-cyan-500/30 flex-shrink-0">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-gray-500">Phone</p>
                  <a href="tel:+916303128505" className="text-sm sm:text-base hover:text-cyan-400 transition-colors">+91 6303128505</a>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:gap-4 text-gray-300">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/20 flex items-center justify-center border border-cyan-500/30 flex-shrink-0">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-gray-500">Email</p>
                  <a href="mailto:editarateam@gmail.com" className="text-sm sm:text-base hover:text-cyan-400 transition-colors">editarateam@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:gap-4 text-gray-300">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/20 flex items-center justify-center border border-cyan-500/30 flex-shrink-0">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-gray-500">Location</p>
                  <span className="text-sm sm:text-base">Hyderabad, Telangana</span>
                </div>
              </div>
            </motion.address>
          </div>

          {/* Vertical Divider */}
          <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-[80%] bg-gradient-to-b from-transparent via-white/20 to-transparent" aria-hidden="true" />

          {/* Right Side - Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-4 sm:space-y-5"
            aria-label="Booking form"
          >
            <div>
              <label htmlFor="name" className="block text-cyan-400 mb-2 text-sm font-medium">Name*</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3.5 sm:p-3 rounded-lg bg-black/50 border border-gray-700 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 text-white transition-all text-base min-h-[48px]"
                required
              />
            </div>

            <div>
              <label htmlFor="mobile" className="block text-cyan-400 mb-2 text-sm font-medium">Mobile Number*</label>
              <input
                type="tel"
                id="mobile"
                name="mobile"
                placeholder="Enter Your Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
                className="w-full p-3.5 sm:p-3 rounded-lg bg-black/50 border border-gray-700 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 text-white transition-all text-base min-h-[48px]"
                required
              />
            </div>

            <div>
              <label htmlFor="occasion" className="block text-cyan-400 mb-2 text-sm font-medium">Event Type*</label>
              <select
                id="occasion"
                name="occasion"
                value={formData.occasion}
                onChange={handleChange}
                className="w-full p-3.5 sm:p-3 rounded-lg bg-black/50 border border-gray-700 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 text-gray-300 transition-all appearance-none cursor-pointer text-base min-h-[48px]"
                required
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239CA3AF'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
              >
                <option value="" disabled>Select Occasion</option>
                <option value="Weddings & Ceremonies">Weddings & Ceremonies (Marriage, Haldi, Sangeet & more)</option>
                <option value="Parties & Celebrations">Parties & Celebrations (Birthdays, Anniversaries & more)</option>
                <option value="Personal Shoots & Reels">Personal Shoots & Reels (Outfit shoots, Car deliveries & more)</option>
                <option value="Business & Brand Content">Business & Brand Content (Decor, Salons, Real Estate & more)</option>
                <option value="Something Else">Something Else (Tell us what you&apos;re looking for)</option>
              </select>
            </div>

            <div>
              <label htmlFor="eventDate" className="block text-cyan-400 mb-2 text-sm font-medium">Event Date*</label>
              <input
                type="date"
                id="eventDate"
                name="eventDate"
                value={formData.eventDate}
                onChange={handleChange}
                className="w-full p-3.5 sm:p-3 rounded-lg bg-black/50 border border-gray-700 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 text-white transition-all text-base min-h-[48px] [color-scheme:dark]"
                required
              />
            </div>

            <div>
              <label htmlFor="eventLocation" className="block text-cyan-400 mb-2 text-sm font-medium">Event Location*</label>
              <input
                type="text"
                id="eventLocation"
                name="eventLocation"
                placeholder="Enter Event Location"
                value={formData.eventLocation}
                onChange={handleChange}
                className="w-full p-3.5 sm:p-3 rounded-lg bg-black/50 border border-gray-700 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 text-white transition-all text-base min-h-[48px]"
                required
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(236, 72, 153, 0.3)" }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white py-3.5 sm:py-4 rounded-lg font-semibold mt-2 transition-all flex items-center justify-center gap-2 min-h-[52px] text-base"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Reserve via WhatsApp ✨
            </motion.button>
          </motion.form>
        </div>
      </motion.div>
    </div>
  )
}
