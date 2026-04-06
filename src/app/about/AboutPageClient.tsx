'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Instagram, Mail, Phone, MapPin, Target, Zap, Heart, Users } from 'lucide-react'

const team = [
  {
    name: "Naga Pavan",
    role: "Founder & CEO",
    bio: "Visionary leader who transformed the event content industry with the idea of instant, real-time reel delivery. Passionate about empowering creators and helping people preserve their most precious moments.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face",
    social: { linkedin: "#", instagram: "https://www.instagram.com/nani_chowdary___?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" }
  },
  {
    name: "Lokesh Dharamaraj",
    role: "Co-Founder & COO",
    bio: "Operations mastermind who built Editara's creator network from the ground up. His expertise in scaling teams and streamlining workflows ensures every event gets the attention it deserves.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop&crop=face",
    social: { linkedin: "#", instagram: "https://www.instagram.com/lokesh_dharmaraj?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" }
  }
]

const values = [
  { icon: Zap, title: "Speed", description: "We believe great content shouldn't take days. Our real-time delivery means you leave with polished reels before your event wraps." },
  { icon: Heart, title: "Passion", description: "Every reel we create is infused with creativity and care. We don't just film events—we capture emotions and tell stories." },
  { icon: Users, title: "Community", description: "Our network of vetted creators is the backbone of Editara. We invest in their growth and they deliver excellence to every client." },
  { icon: Target, title: "Precision", description: "From matching the right creator to your event to delivering content on time, we obsess over every detail of the experience." }
]

export default function AboutPageClient() {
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
            <span className="text-sm sm:text-base">Return Home</span>
          </Link>
          <Link href="/">
            <img src="/flashlogo.png" alt="Editara" className="h-10 sm:h-12 w-auto object-contain" />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pt-24 sm:pt-28 pb-12 sm:pb-16">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 sm:mb-20"
        >
          <div className="flex justify-center mb-6 sm:mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="px-4 sm:px-5 py-1.5 sm:py-2 w-fit text-base sm:text-lg md:text-xl font-semibold bg-cyan-500/10 text-cyan-400 border-cyan-500/50 border rounded-lg"
            >
              Our Story
            </motion.div>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            We Don&apos;t Just Film Events.{' '}
            <span className="font-['Instrument_Serif'] font-normal italic bg-gradient-to-r from-yellow-400 via-cyan-500 to-fuchsia-500 text-transparent bg-clip-text">
              We Preserve Memories
            </span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Editara was born from a simple frustration: why does it take days to get content from an event that lasts only hours? We set out to change that forever.
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 sm:mb-24"
        >
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 sm:p-10 md:p-12 border border-white/10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
              Our <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-transparent bg-clip-text">Mission</span>
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              We believe every celebration deserves to be shared instantly. Whether it&apos;s a wedding, a product launch, or a milestone birthday—your content should be ready while the excitement is still fresh.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              Editara connects you with skilled creators who capture, edit, and deliver professional reels in real-time. No waiting, no follow-ups, no compromises on quality.
            </p>
            <p className="text-gray-400 leading-relaxed">
              From our humble beginnings in Hyderabad, we&apos;ve grown into a trusted network of creators serving events across India. And we&apos;re just getting started.
            </p>
          </div>
        </motion.section>

        {/* Values Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 sm:mb-24"
        >
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              What <span className="font-['Instrument_Serif'] font-normal italic">Drives Us</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">The core values that shape every Editara experience</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 hover:border-cyan-500/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Team Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 sm:mb-20"
        >
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              Meet the <span className="font-['Instrument_Serif'] font-normal italic bg-gradient-to-r from-yellow-400 via-cyan-500 to-fuchsia-500 text-transparent bg-clip-text">Founders</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">The minds behind Editara&apos;s instant content revolution</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group relative overflow-hidden rounded-3xl bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-xl border border-white/10 hover:border-cyan-500/30 transition-all duration-500"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 p-6 sm:p-8">
                  {/* Image */}
                  <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-6 rounded-full overflow-hidden border-2 border-cyan-500/30 group-hover:border-cyan-400 transition-colors">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Info */}
                  <div className="text-center">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-cyan-400 text-sm font-semibold mb-4">{member.role}</p>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">{member.bio}</p>
                    
                    {/* Social Links */}
                    <div className="flex justify-center gap-3">
                      <a 
                        href={member.social.instagram} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center hover:bg-cyan-500/20 transition-colors"
                      >
                        <Instagram className="w-5 h-5 text-cyan-400" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Stats Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 sm:mb-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {[
              { value: "500+", label: "Reels Delivered" },
              { value: "200+", label: "Happy Clients" },
              { value: "50+", label: "Active Creators" },
              { value: "1 Hour", label: "Avg. Delivery" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-4 sm:p-6 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10"
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-400 via-cyan-500 to-fuchsia-500 text-transparent bg-clip-text mb-1 sm:mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-xs sm:text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-cyan-500/10 via-fuchsia-500/10 to-cyan-500/10 rounded-3xl p-8 md:p-12 border border-cyan-500/20 max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Experience <span className="text-cyan-400">Editara</span>?
            </h2>
            <p className="text-gray-400 mb-6">
              Book your instant reel session today and leave with content you&apos;ll love.
            </p>
            <Link href="/booking">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white px-8 py-4 rounded-full font-semibold inline-flex items-center gap-2"
              >
                Reserve Your Session
                <ArrowLeft className="w-5 h-5 rotate-180" />
              </motion.button>
            </Link>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="py-16 bg-gradient-to-b from-black to-gray-900 border-t border-white/10 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="flex flex-col items-start">
              <img src="/flashlogo.png" alt="Editara Logo" className="h-20 sm:h-24 w-auto object-contain mb-6" />
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Filmed. Edited. Delivered. Before you leave. Experience content creation at the speed of celebration.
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
