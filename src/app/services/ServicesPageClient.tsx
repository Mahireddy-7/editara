'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Instagram, Mail, Phone, MapPin, Check, ArrowRight } from 'lucide-react'

const services = [
  {
    title: "Birthdays & Celebrations",
    subtitle: "Make every birthday unforgettable",
    items: [
      "Birthday Parties & Surprise Celebrations",
      "Graduation Parties & Milestone Events",
      "Baby Showers & Housewarming Gatherings",
      "Anniversary Celebrations & Family Reunions",
      "Themed Parties & Get-Togethers",
      "Festivals: Diwali, Holi, Eid, Christmas & more"
    ]
  },
  {
    title: "Political Events",
    subtitle: "Powerful content for campaigns & rallies",
    items: [
      "Political Rallies & Public Meetings",
      "Campaign Coverage & Promotional Reels",
      "Press Conferences & Announcements",
      "Party Conventions & Leadership Summits",
      "Public Outreach & Community Events",
      "NGO Campaigns & Social Causes"
    ]
  },
  {
    title: "Family Functions",
    subtitle: "Precious moments, captured beautifully",
    items: [
      "Weddings & Receptions",
      "Mehendi, Sangeet, Haldi & Make-Up Shoots",
      "Engagements & Pre-Wedding Shoots",
      "Family Gatherings & Home Tours",
      "Airport Send-Offs & Welcome Home Moments",
      "Cultural & Religious Ceremonies"
    ]
  },
  {
    title: "Celebrity & Corporate Events",
    subtitle: "Professional coverage for high-profile occasions",
    items: [
      "Celebrity Appearances & Brand Endorsements",
      "Corporate Conferences & Product Launches",
      "Store Launches & Retail Promotions",
      "Real Estate Showcases & Interior Tours",
      "Brand Campaigns & Influencer Collaborations",
      "Car & Bike Deliveries & Unboxing Reels"
    ]
  }
]

export default function ServicesPageClient() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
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

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors min-h-[44px]">
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            <span className="text-sm sm:text-base">Back to Home</span>
          </Link>
          <Link href="/">
            <img src="/flashlogo.png" alt="Editara" className="h-10 sm:h-12 w-auto object-contain" />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pt-24 sm:pt-28 pb-12 sm:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <div className="flex justify-center mb-6 sm:mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="px-4 sm:px-5 py-1.5 sm:py-2 w-fit text-base sm:text-lg md:text-xl font-semibold bg-cyan-500/10 text-cyan-400 border-cyan-500/50 border rounded-lg"
            >
              Our Services
            </motion.div>
          </div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
              Our Best in Every Frame & Crafted to{' '}
              <span className="font-['Instrument_Serif'] font-normal italic bg-gradient-to-r from-yellow-400 via-cyan-500 to-fuchsia-500 text-transparent bg-clip-text">
                Elevate Every Moment
              </span>
            </h1>
            <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-5xl mx-auto px-2">
              We make reels that hit differently. From launch days to weddings, we help you grow, connect, and stay trending - fast, fresh, and on point.
            </p>
          </motion.div>

          {/* Services Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-6xl mx-auto" aria-label="Our services">
            {services.map((service, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-5 sm:p-6 rounded-2xl border-2 border-cyan-500/30 bg-gradient-to-b from-[#0A0A0A] to-black/40 relative overflow-hidden flex flex-col h-full group"
                style={{ boxShadow: 'rgba(236, 72, 153, 0.05) 0px 0px 20px' }}
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-20 pointer-events-none" />
                
                {/* Glow effect */}
                <div className="absolute bottom-0 left-1/2 translate-y-2/3 -translate-x-1/2 w-[400px] h-[200px] bg-cyan-500 rounded-full blur-[100px] opacity-30 pointer-events-none group-hover:opacity-50 transition-opacity" />

                <div className="relative z-10 flex flex-col flex-grow">
                  <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center">
                    {service.title}
                    <span className="text-cyan-400 text-xs sm:text-sm block mt-1 font-normal">
                      {service.subtitle}
                    </span>
                  </h2>

                  <ul className="space-y-1.5 sm:space-y-2 mb-6 sm:mb-8 flex-grow" role="list">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <Check className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="text-gray-300 text-xs sm:text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link 
                    href="https://wa.me/916303128505?text=Hi%20Editara!%20I'm%20interested%20in%20your%20instant%20reel%20services.%20Can%20you%20please%20share%20more%20details?" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-4 sm:px-6 py-3 rounded-xl text-base sm:text-lg font-medium bg-gradient-to-br from-cyan-500 via-cyan-500 to-fuchsia-600 hover:from-cyan-500/95 hover:via-cyan-500/95 hover:to-fuchsia-600/95 transition-all shadow-[0_2px_12px_-3px_rgba(236,72,153,0.4)] text-white flex items-center justify-center gap-2 relative z-10 min-h-[48px]"
                    >
                      Book Now
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-1" aria-hidden="true" />
                    </motion.button>
                  </Link>
                </div>
              </motion.article>
            ))}
          </section>

          {/* CTA Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-16 text-center"
            aria-labelledby="cta-heading"
          >
            <div className="bg-gradient-to-r from-cyan-500/10 via-fuchsia-500/10 to-cyan-500/10 rounded-3xl p-8 md:p-12 border border-cyan-500/20 max-w-4xl mx-auto">
              <h2 id="cta-heading" className="text-2xl md:text-3xl font-bold mb-4">
                Can&apos;t find your event type?
              </h2>
              <p className="text-gray-400 mb-6">
                We cover all kinds of events! Reach out to us and let&apos;s discuss your requirements.
              </p>
              <Link 
                href="https://wa.me/916303128505?text=Hi%20Editara!%20I%20have%20a%20custom%20event%20requirement.%20Can%20we%20discuss?" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white px-8 py-4 rounded-full font-semibold inline-flex items-center gap-2"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  Contact Us
                </motion.button>
              </Link>
            </div>
          </motion.section>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-16 bg-gradient-to-b from-black to-gray-900 border-t border-white/10 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="flex flex-col items-start">
              <img src="/flashlogo.png" alt="Editara Logo" className="h-20 sm:h-24 w-auto object-contain mb-6" />
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Shot. Edited. Delivered. Before you pack up. Experience content creation at the speed of celebration.
              </p>
              <div className="flex gap-3">
                <a href="https://www.instagram.com/editara.in?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram" className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center hover:bg-cyan-500/30 transition-colors">
                  <Instagram className="w-5 h-5 text-cyan-400" />
                </a>
                <a href="https://wa.me/916303128505?text=Hi%20Editara!%20I'm%20interested%20in%20your%20instant%20reel%20services.%20Can%20you%20please%20share%20more%20details?" target="_blank" rel="noopener noreferrer" aria-label="Contact us on WhatsApp" className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center hover:bg-cyan-500/30 transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-cyan-400" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </a>
                <a href="tel:+916303128505" aria-label="Call us" className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center hover:bg-cyan-500/30 transition-colors">
                  <Phone className="w-5 h-5 text-cyan-400" />
                </a>
                <a href="mailto:editarateam@gmail.com" aria-label="Email us" className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center hover:bg-cyan-500/30 transition-colors">
                  <Mail className="w-5 h-5 text-cyan-400" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-cyan-400 transition-colors">About</Link></li>
                <li><Link href="/pricing" className="hover:text-cyan-400 transition-colors">Pricing</Link></li>
                <li><Link href="/services" className="hover:text-cyan-400 transition-colors">Services</Link></li>
                <li><Link href="/#process" className="hover:text-cyan-400 transition-colors">Process</Link></li>
                <li><Link href="/#testimonials" className="hover:text-cyan-400 transition-colors">Testimonials</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/terms" className="hover:text-cyan-400 transition-colors">Terms & Conditions</Link></li>
                <li><Link href="/privacy" className="hover:text-cyan-400 transition-colors">Privacy Policy</Link></li>
                <li><Link href="/refund" className="hover:text-cyan-400 transition-colors">Refund Policy</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Contact Us</h4>
              <address className="not-italic space-y-3 text-gray-400 text-sm">
                <a href="mailto:editarateam@gmail.com" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                  <Mail className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                  editarateam@gmail.com
                </a>
                <a href="https://wa.me/916303128505?text=Hi%20Editara!%20I'm%20interested%20in%20your%20instant%20reel%20services.%20Can%20you%20please%20share%20more%20details?" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                  <Phone className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                  +91 6303128505
                </a>
                <a href="https://maps.google.com/?q=Hyderabad" target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-cyan-400 transition-colors">
                  <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" aria-hidden="true" />
                  <span>Hyderabad</span>
                </a>
              </address>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
            <p>© 2026 - Editara</p>
            <p className="mt-1">Built by <a href="https://umas.pro" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">umas.pro</a></p>
          </div>
        </div>
      </footer>
    </div>
  )
}
