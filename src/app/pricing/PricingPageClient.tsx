'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Check, ArrowRight, Instagram, Mail, Phone, MapPin } from 'lucide-react'

// Pricing Card Component - Consistent heights within rows
function PricingCard({ 
  title, 
  subtitle, 
  description, 
  originalPrice, 
  price, 
  features,
  popular = false,
  bestSeller = false,
  delay = 0,
  showEach = false
}: { 
  title: string
  subtitle?: string
  description?: string
  originalPrice?: string
  price: string
  features: string[]
  popular?: boolean
  bestSeller?: boolean
  delay?: number
  showEach?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="relative overflow-hidden rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 flex flex-col h-full shadow-2xl group"
    >
      {/* Popular Badge */}
      {popular && (
        <div className="absolute left-1/2 -translate-x-1/2 top-3 z-20 flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-[#232b33] via-[#232b33]/80 to-[#232b33]/60 border border-white/10 shadow-lg backdrop-blur-md">
          <span className="text-sm mr-1.5">🔥</span>
          <span className="text-white font-semibold text-xs drop-shadow-sm">Most popular</span>
        </div>
      )}
      
      {/* Best Seller Badge */}
      {bestSeller && (
        <div className="absolute left-1/2 -translate-x-1/2 top-3 z-20 flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-[#f83f5e] via-[#FF1493] to-[#8A2BE2] border border-white/10 shadow-lg backdrop-blur-md">
          <span className="text-sm mr-1.5">⭐</span>
          <span className="text-white font-semibold text-xs drop-shadow-sm">Best Seller</span>
        </div>
      )}
      
      {/* Glow Effect */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-60 h-32 bg-gradient-to-br from-[#f83f5e]/30 via-cyan-500/20 to-yellow-500/20 blur-[60px] rounded-full z-0"></div>
      
      {/* Header Section */}
      <div className={`relative z-10 text-center p-6 pb-0 ${(popular || bestSeller) ? 'pt-12' : ''}`}>
        <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-1">{title}</h3>
        {subtitle && <div className="text-cyan-400 text-xs font-semibold mb-2 uppercase tracking-wide">{subtitle}</div>}
        {description && <div className="text-gray-400 text-sm mb-4">{description}</div>}
        
        {/* Price Section */}
        <div className="flex flex-col items-center justify-center gap-1 mb-4">
          {originalPrice && (
            <span className="flex items-center gap-2 text-base font-semibold text-gray-500 line-through">
              {originalPrice}
            </span>
          )}
          <span className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-yellow-400 via-cyan-500 to-fuchsia-500 text-transparent bg-clip-text">
            {price}
          </span>
          <span className="text-sm text-gray-400 font-medium"></span>
          {showEach && <div className="text-xs text-gray-400 mt-0.5">each</div>}
        </div>
      </div>
      
      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-[#f83f5e]/20 via-white/10 to-[#f83f5e]/20 mx-6 relative z-10"></div>
      
      {/* Features Section - Flex-grow to push button to bottom */}
      <div className="relative z-10 p-6 pt-4 flex-grow">
        <div className="text-xs uppercase tracking-wider text-cyan-400 mb-3 text-center">What&apos;s included</div>
        <div className="space-y-2">
          {features.map((feature, i) => (
            <div key={i} className="flex items-start gap-2.5 group">
              <Check className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
              <span className="text-gray-300 group-hover:text-white transition-colors duration-300 text-left text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Button - Always at bottom */}
      <div className="relative z-10 p-6 pt-0">
        <Link href="https://wa.me/916303128505?text=Hey%20Editara%2C%0AI'm%20interested%20in%20availing%20your%20instant%20content%20creation%20services." target="_blank" rel="noopener noreferrer" className="w-full block">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full px-6 py-3 rounded-xl text-base font-medium bg-gradient-to-br from-cyan-500 via-cyan-500 to-fuchsia-600 hover:from-cyan-500/95 hover:via-cyan-500/95 hover:to-fuchsia-600/95 transition-all shadow-[0_2px_12px_-3px_rgba(236,72,153,0.4)] text-white flex items-center justify-center gap-2"
          >
            Let&apos;s Editara It
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </Link>
      </div>
    </motion.div>
  )
}

export default function PricingPageClient() {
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
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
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
              Transparent Pricing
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
              Invest in{' '}
              <span className="font-['Instrument_Serif'] font-normal italic bg-gradient-to-r from-yellow-400 via-cyan-500 to-fuchsia-500 text-transparent bg-clip-text">
                Unforgettable Moments
              </span>
            </h1>
            <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto px-2">
              Premium instant content creation at prices that make sense. No hidden costs, no surprises. Just stunning reels delivered before your event wraps.
            </p>
          </motion.div>
          
          {/* Basic Packages */}
          <section className="mb-16" aria-labelledby="quick-essential-heading">
            <h2 id="quick-essential-heading" className="text-2xl md:text-3xl text-white text-center mb-3">Quick & Essential</h2>
            <p className="text-gray-400 text-center mb-8">Perfect for intimate gatherings, personal shoots, and smaller celebrations</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto items-stretch">
              {/* Hourly Plan */}
              <PricingCard
                title="Hourly Plan"
                subtitle="QUICK, SHARP, MEMORABLE"
                description="One hour. One stunning reel. Zero wait."
                price="₹1,499"
                features={[
                  "1 hour of cinematic capture",
                  "1 professionally edited reel",
                  "Skilled creator with iPhone pro setup",
                  "Instant delivery before you leave",
                  "Trending music selection"
                ]}
                delay={0}
              />
              
              {/* Half Day Plan */}
              <PricingCard
                title="Half Day Plan"
                subtitle="CAPTURE EVERY MOMENT"
                description="Extended coverage for events that deserve more time."
                originalPrice="₹5,999"
                price="₹4,499"
                features={[
                  "Up to 4 hours of cinematic coverage",
                  "3 polished reels delivered instantly",
                  "2 Dedicated creators with pro equipment",
                  "Full raw footage access",
                  "Shot on latest iPhone technology",
                  "Trending music & effects included"
                ]}
                popular={true}
                delay={0.1}
              />
              
              {/* Extra Reel Add On */}
              <PricingCard
                title="Extra Reel"
                subtitle="BOOST YOUR CONTENT"
                description="Need more reels? Add extra polished reels to any package."
                price="₹1,000"
                showEach={true}
                features={[
                  "1 additional edited reel",
                  "Same instant delivery promise",
                  "Consistent quality & style"
                ]}
                delay={0.2}
              />
              
              {/* Extended Hours Add On */}
              <PricingCard
                title="Extended Hours"
                subtitle="MORE TIME, MORE MEMORIES"
                description="Don't let the clock cut your story short."
                price="₹1,000"
                showEach={true}
                features={[
                  "1 additional hour of coverage",
                  "Seamless extended capture",
                  "No moment missed"
                ]}
                delay={0.25}
              />
            </div>
          </section>
          
          {/* Wedding Packages */}
          <section className="mb-16" aria-labelledby="wedding-heading">
            <h2 id="wedding-heading" className="text-2xl md:text-3xl text-white text-center mb-3">Wedding Collections</h2>
            <p className="text-gray-400 text-center mb-8">Your once-in-a-lifetime moments deserve content that lasts forever</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto items-stretch">
              {/* Starter Plan */}
              <PricingCard
                title="Starter Plan"
                subtitle="ONE PERFECT EVENT"
                description="Single event coverage with instant, shareable reels that capture the essence of your celebration."
                originalPrice="₹12,999"
                price="₹10,000"
                features={[
                  "Complete coverage of 1 event (up to 6 hours)",
                  "4 cinematic reels, shot on iPhone",
                  "1 dedicated creator on-site",
                  "Complementary candid photographs",
                  "Same-day preview & delivery",
                  "Complete raw footage access",
                  "Trending music & effects"
                ]}
                delay={0.3}
              />
              
              {/* Classic Plan */}
              <PricingCard
                title="Classic Plan"
                subtitle="THREE CELEBRATIONS"
                description="Cover your haldi, sangeet, and wedding day with content that tells your complete love story."
                originalPrice="₹34,999"
                price="₹27,000"
                features={[
                  "3 events beautifully covered (up to 6 hours each)",
                  "12 cinematic reels across all events",
                  "Up to 2 creators for larger celebrations",
                  "Same-day delivery for every event",
                  "Complementary candid photographs",
                  "Complete raw footage access",
                  "Trending music & effects"
                ]}
                delay={0.35}
              />
              
              {/* Premium Plan */}
              <PricingCard
                title="Premium Plan"
                subtitle="FOUR UNFORGETTABLE EVENTS"
                description="Comprehensive coverage for the wedding that deserves to be remembered in every detail."
                originalPrice="₹44,999"
                price="₹36,000"
                features={[
                  "4 events captured cinematically (up to 6 hours each)",
                  "15 stunning reels delivered instantly",
                  "Up to 2 creators for seamless coverage",
                  "Complementary candid photographs",
                  "Same-day preview & delivery",
                  "Social media management assistance",
                  "Complete raw footage access"
                ]}
                bestSeller={true}
                delay={0.4}
              />
              
              {/* Signature Plan */}
              <PricingCard
                title="Signature Plan"
                subtitle="THE COMPLETE WEDDING STORY"
                description="From mehendi to reception, every ritual, every emotion, every memory. Captured and delivered instantly."
                originalPrice="₹59,999"
                price="₹48,000"
                features={[
                  "6 events fully covered (up to 6 hours each)",
                  "25 cinematic reels telling your story",
                  "Up to 2 dedicated creators",
                  "Up to 150 complementary photographs",
                  "Dedicated content curator",
                  "Social media management included",
                  "Live Instagram stories",
                  "Same-day delivery guaranteed",
                  "Complete raw footage access"
                ]}
                delay={0.45}
              />
            </div>
          </section>
          
          {/* Corporate Packages */}
          <section className="mb-12" aria-labelledby="corporate-heading">
            <h2 id="corporate-heading" className="text-2xl md:text-3xl text-white text-center mb-3">Corporate & Business</h2>
            <p className="text-gray-400 text-center mb-8">Elevate your brand with content that engages, converts, and captivates</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto items-stretch">
              <PricingCard
                title="Single Event Plan"
                subtitle="MAKE YOUR EVENT UNFORGETTABLE"
                description="Conference, product launch, or brand activation. We capture the energy and deliver instantly."
                price="₹6,000"
                features={[
                  "3 high-impact reels, shot on iPhone",
                  "Up to 2 creators for comprehensive coverage",
                  "6 hours of professional capture",
                  "Behind-the-scenes moments",
                  "Interview & interaction clips",
                  "Live Instagram stories",
                  "Instant same-day delivery",
                  "Complete raw footage access"
                ]}
                delay={0.5}
              />
              
              <PricingCard
                title="Monthly Creator Plan"
                subtitle="YOUR DEDICATED CONTENT TEAM"
                description="Consistent, high-quality content that keeps your brand relevant and your audience engaged all month long."
                price="₹20,000"
                features={[
                  "10 strategically crafted reels",
                  "10 hours of shoot time (flexible scheduling)",
                  "Up to 2 creators as needed",
                  "Live Instagram stories",
                  "Behind-the-scenes content",
                  "Crowd reactions & testimonials",
                  "Concept-to-creation content planning",
                  "Interview-style video clips",
                  "Complete raw footage access"
                ]}
                delay={0.55}
              />
            </div>
          </section>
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
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-cyan-400 transition-colors">About</Link></li>
                <li><Link href="/pricing" className="hover:text-cyan-400 transition-colors">Pricing</Link></li>
                <li><Link href="/services" className="hover:text-cyan-400 transition-colors">Services</Link></li>
                <li><Link href="/#process" className="hover:text-cyan-400 transition-colors">Our Process</Link></li>
                <li><Link href="/#testimonials" className="hover:text-cyan-400 transition-colors">Client Stories</Link></li>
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
              <h4 className="font-semibold text-white mb-4">Get in Touch</h4>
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
                  <span>Hyderabad, India</span>
                </a>
              </address>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
            <p>© 2026 - Editara. All rights reserved.</p>
            <p className="mt-1">Built by <a href="https://umas.pro" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">umas.pro</a></p>
          </div>
        </div>
      </footer>
    </div>
  )
}
