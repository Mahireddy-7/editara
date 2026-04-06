'use client'

import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import Link from 'next/link'
import { ChevronDown, Menu, X, Check, ArrowRight, Play, Star, Zap, Instagram, Phone, Sparkles, Video, FileKey, Award, RefreshCw, BadgeDollarSign, Lock, Mail, MapPin } from 'lucide-react'
import WhatsAppChat from '@/components/WhatsAppChat'

// Hero Section with Flip Words Animation
const flipWords = ["Birthdays", "Political Events", "Family Functions", "Celebrity Events", "Corporate Events", "Car & Bike Deliveries"]

function FlipWords() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % flipWords.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={currentIndex}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="inline-block text-2xl sm:text-4xl lg:text-6xl font-bold bg-gradient-to-r from-yellow-400 via-cyan-500 to-fuchsia-500 text-transparent bg-clip-text"
      >
        {flipWords[currentIndex]}
      </motion.span>
    </AnimatePresence>
  )
}

// Brand Carousel with Infinite Scroll
function BrandCarousel({ direction = 'left' }: { direction?: 'left' | 'right' }) {
  const brands = [
    "Microsoft", "Google", "Apple", "Meta", "Amazon", "Netflix", "Spotify", "Uber", "Airbnb", "Tesla", "Nike", "Adobe", "Slack", "Zoom", "Stripe"
  ]

  return (
    <div className="relative overflow-hidden py-8">
      <motion.div
        animate={{ x: direction === 'left' ? [0, -1920] : [-1920, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex gap-12 items-center whitespace-nowrap"
      >
        {[...brands, ...brands].map((brand, i) => (
          <div
            key={i}
            className="flex-shrink-0 px-8 py-4 bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 hover:border-cyan-500/50 transition-all duration-300"
          >
            <span className="text-xl font-semibold text-white/80 hover:text-white transition-colors">{brand}</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

// Pricing Card
function PricingCard({ 
  title, 
  subtitle, 
  description, 
  originalPrice, 
  price, 
  features,
  popular = false 
}: { 
  title: string
  subtitle: string
  description: string
  originalPrice: string
  price: string
  features: string[]
  popular?: boolean
}) {
  const handleBooking = () => {
    const message = `Hello Editara! 🎬

I'd like to reserve the *${title}* package!

*Package Details:*
${features.map(f => `• ${f}`).join('\n')}

*Cost:* ${price}

Could you share availability and the next steps?`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/916303128505?text=${encodedMessage}`, '_blank')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 p-8 flex flex-col"
    >
      {popular && (
        <div className="absolute top-4 right-4 bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-white text-xs font-bold px-3 py-1 rounded-full">
          POPULAR
        </div>
      )}
      <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
      <p className="text-cyan-400 text-sm font-semibold mb-2">{subtitle}</p>
      <p className="text-gray-400 text-sm mb-6">{description}</p>
      <div className="mb-6">
        <span className="text-lg text-gray-500 line-through">{originalPrice}</span>
        <div className="text-5xl font-extrabold bg-gradient-to-r from-yellow-400 via-cyan-500 to-fuchsia-500 text-transparent bg-clip-text">
          {price}
        </div>
        <span className="text-gray-400 text-sm"></span>
      </div>
      <div className="flex-grow">
        <ul className="space-y-3">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
              <span className="text-gray-300 text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      <motion.button
        onClick={handleBooking}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white font-semibold flex items-center justify-center gap-2"
      >
        Book Now <ArrowRight className="w-5 h-5" />
      </motion.button>
    </motion.div>
  )
}

// Feature Card with Scroll Animation
function FeatureCard({ 
  icon: Icon, 
  title, 
  description, 
  index 
}: { 
  icon: React.ElementType
  title: string
  description: string
  index: number 
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative"
    >
      <div className="relative h-full p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-500/40 transition-all duration-300 overflow-hidden">
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/20 border border-cyan-500/20 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
          <Icon className="w-6 h-6 text-cyan-400" />
        </div>
        
        {/* Content */}
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
          {title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  )
}

// Booking Form Component
function BookingForm() {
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
    
    const message = `Hello Editara! 🎬

I'd like to reserve a session!

*Name:* ${formData.name}
*Mobile:* ${formData.mobile}
*Event Type:* ${formData.occasion}
*Event Date:* ${formData.eventDate}
*Event Location:* ${formData.eventLocation}

Excited to connect with you! ✨`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/916303128505?text=${encodedMessage}`, '_blank')
  }

  return (
    <motion.form
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="space-y-4 sm:space-y-5"
    >
      <div>
        <label htmlFor="name" className="block text-cyan-400 mb-2 text-sm font-medium">Name*</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter Your Name"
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
          value={formData.mobile}
          onChange={handleChange}
          placeholder="Enter Your Mobile Number"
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
          <option value="Something Else">Something Else (Tell us what you're looking for)</option>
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
          value={formData.eventLocation}
          onChange={handleChange}
          placeholder="Enter Event Location"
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
        Let's Editara It ✨
      </motion.button>
    </motion.form>
  )
}

// Process Timeline
function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  const steps = [
    { num: "01", title: "Tell Us Your Vision", desc: "Share your event details, aesthetic preferences, and creative goals. We listen carefully and craft a plan." },
    { num: "02", title: "Get Paired with a Pro", desc: "We connect you with a vetted creator near you, perfectly matched to your event style." },
    { num: "03", title: "Every Moment Captured", desc: "Your creator arrives on schedule, fully equipped to film every highlight with cinematic quality." },
    { num: "04", title: "Edited While You Enjoy", desc: "Live editing happens during your event, so your content is ready before the celebration ends." },
    { num: "05", title: "Leave with Ready-to-Share Reels", desc: "Get your polished, post-ready reels within hours, not days. No waiting around, no follow-ups." },
    { num: "06", title: "Polished to Perfection", desc: "Need adjustments? We include free revisions to make sure you're completely satisfied." },
  ]

  return (
    <div ref={containerRef} className="relative py-12 sm:py-16 md:py-20">
      {/* Animated Line - Left on mobile, center on desktop */}
      <div className="absolute left-[18px] sm:left-1/2 top-0 bottom-0 w-0.5 bg-gray-800 sm:-translate-x-1/2">
        <motion.div
          style={{ height: lineHeight }}
          className="w-full bg-gradient-to-b from-cyan-500 to-fuchsia-500"
        />
      </div>

      <div className="space-y-8 sm:space-y-16 md:space-y-24">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="relative flex items-center"
          >
            {/* Dot indicator - positioned on the timeline */}
            <motion.div
              whileInView={{ scale: [0, 1.2, 1] }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="absolute left-[12px] sm:left-1/2 sm:-translate-x-1/2 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 border-2 sm:border-[3px] border-black z-10"
            />
            
            {/* Content - positioned based on index */}
            <div className={`ml-12 sm:ml-0 sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:pl-12 sm:ml-auto sm:text-left'}`}>
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-cyan-500 to-transparent mb-1">
                {step.num}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-cyan-400 mb-1">{step.title}</h3>
              <p className="text-sm sm:text-base text-gray-300">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// Testimonials Carousel
function TestimonialsCarousel() {
  const testimonials = [
    { quote: "My engagement reel was ready before the dessert was served! Editara's speed and quality blew everyone away. Truly next-level content creation.", name: "Sneha Kapoor", role: "Bride-to-be" },
    { quote: "We hired Editara for a product launch and got 6 polished reels the same evening. Our social media engagement tripled overnight. Incredible ROI!", name: "Arjun Malhotra", role: "Marketing Director" },
    { quote: "From booking to delivery, everything was seamless. The creator was professional, creative, and captured our sangeet perfectly. Highly recommend!", name: "Ritu Deshmukh", role: "Event Host" },
    { quote: "I needed content for my fashion brand's store opening. Editara delivered stunning reels before we even closed the doors. My Instagram blew up!", name: "Meera Iyer", role: "Fashion Entrepreneur" },
    { quote: "As a content creator, I'm picky about quality. Editara exceeded my expectations—cinematic shots, trending audio, and delivered in under an hour.", name: "Karan Joshi", role: "Travel Influencer" },
    { quote: "Booked them for my parents' 25th anniversary surprise. The reel made everyone emotional. Editara captured the love in the room beautifully.", name: "Aditi Rao", role: "Daughter" },
    { quote: "Editara captured my bridal prep so beautifully—I had tears watching the reel. The lighting, the music, everything was perfect. Can't thank them enough!", name: "Deepthi", role: "Bride-to-be" },
    { quote: "I was skeptical about instant reels, but Editara proved me wrong. Our wedding highlights were ready before the reception started. My family couldn't believe it!", name: "Umashankar", role: "Groom-to-be" },
  ]

  return (
    <div className="relative overflow-hidden py-8">
      <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 md:w-32 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 md:w-32 bg-gradient-to-l from-black to-transparent z-10" />
      
      <motion.div
        animate={{ x: [0, -2000] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="flex gap-4 sm:gap-6"
      >
        {[...testimonials, ...testimonials].map((t, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-80 bg-white/5 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-white/10"
          >
            <p className="text-gray-300 text-sm sm:text-base mb-4">"{t.quote}"</p>
            <div>
              <h4 className="text-white font-semibold text-sm sm:text-base">{t.name}</h4>
              <p className="text-gray-500 text-xs sm:text-sm">{t.role}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

// FAQ Accordion
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    { q: "What does 'instant delivery' really mean?", a: "We deliver polished reels within 30 minutes to 1 hour of your event—often before the last guest leaves. No delays, no follow-ups." },
    { q: "Which types of events do you cover?", a: "Weddings, birthdays, corporate launches, influencer shoots, store openings—if it's worth capturing, we'll film it cinematically." },
    { q: "Do I get access to the raw footage?", a: "Absolutely. You receive both the finished reels and all original raw files. Full ownership, no restrictions." },
    { q: "How can I join as a Editara creator?", a: "We're always seeking talented creators! Apply through our Creator Program page and become part of our professional network." },
    { q: "Is my event content kept safe?", a: "Your content is encrypted, backed up, and protected under strict data agreements. Your memories stay yours." },
    { q: "What if I want changes to my reel?", a: "Every package includes up to 2 free revisions. We adjust until you're completely happy with the result." },
    { q: "What's the booking process?", a: "Fill out our quick form, message us on Instagram, or reach out via WhatsApp. We'll connect you with the ideal creator within hours." },
  ]

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {faqs.map((faq, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden"
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full px-6 py-5 flex justify-between items-center text-left"
          >
            <span className="font-medium text-white">{faq.q}</span>
            <motion.div
              animate={{ rotate: openIndex === i ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-5 h-5 text-cyan-400" />
            </motion.div>
          </button>
          <motion.div
            initial={false}
            animate={{ height: openIndex === i ? "auto" : 0, opacity: openIndex === i ? 1 : 0 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-gray-400">{faq.a}</p>
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}

// Instagram Reel Card Component
function InstagramReelCard({ reel, index }: { reel: { id: string; url: string; description: string }; index: number }) {
  return (
    <motion.a
      href={reel.url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.03 }}
      className="flex-shrink-0 w-[140px] sm:w-[160px] md:w-[180px] rounded-xl overflow-hidden bg-white/5 backdrop-blur-lg border border-white/10 group relative"
    >
      <div className="relative aspect-[9/16]">
        {/* Thumbnail image */}
        <img 
          src={`/thumbnails/${reel.id}.jpg`}
          alt={reel.description}
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Reel indicator */}
        <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm rounded-full px-1.5 py-0.5 flex items-center gap-1">
          <Play className="w-2.5 h-2.5 text-white" fill="white" />
        </div>
        
        {/* Hover overlay with play button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30">
            <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
          </div>
        </div>
        
        {/* Caption at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-2">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-5 h-5 rounded-full bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-yellow-500 flex items-center justify-center">
              <span className="text-white text-[8px] font-bold">F</span>
            </div>
            <span className="text-white text-[10px] font-semibold">@editara.in</span>
          </div>
        </div>
      </div>
    </motion.a>
  );
}

// Instagram Feed Component with Real Thumbnails
function InstagramFeed() {
  // Instagram reel data with IDs for fetching thumbnails
  const reels = [
    { id: 'DTwoVOFiD6B', url: "https://www.instagram.com/reel/DTwoVOFiD6B/", description: "Editara magic ✨" },
    { id: 'DUUrpaOEzS_', url: "https://www.instagram.com/reel/DUUrpaOEzS_/", description: "Epic moments captured 🔥" },
    { id: 'DWCFV4uPH6W', url: "https://www.instagram.com/reel/DWCFV4uPH6W/", description: "Beautiful celebration 💍" },
    { id: 'DWQUPNmTFJD', url: "https://www.instagram.com/reel/DWQUPNmTFJD/", description: "Unforgettable memories 📸" },
    { id: 'DWoo_hjoDOR', url: "https://www.instagram.com/reel/DWoo_hjoDOR/", description: "Cinematic memories 🎬" },
    { id: 'DWoTYBfTpJb', url: "https://www.instagram.com/reel/DWoTYBfTpJb/", description: "Picture perfect ✨" },
    { id: 'DWvrLfJxQVg', url: "https://www.instagram.com/reel/DWvrLfJxQVg/", description: "We sing you vibe... 🎤🎵" },
    { id: 'DWZV_JUz_Vq', url: "https://www.instagram.com/reel/DWZV_JUz_Vq/", description: "Incredible energy ⚡" },
    { id: 'DWGHoCfTroe', url: "https://www.instagram.com/reel/DWGHoCfTroe/", description: "Stunning visuals 🌟" },
    { id: 'DUQcQO2iOcQ', url: "https://www.instagram.com/reel/DUQcQO2iOcQ/", description: "Captured by Editara 📽️" },
  ];

  // Duplicate for infinite scroll
  const allReels = [...reels, ...reels]

  return (
    <div className="relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
      
      <motion.div
        animate={{ x: [-2000, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex gap-4 py-2"
      >
        {allReels.map((reel, i) => (
          <InstagramReelCard key={`reel-${i}`} reel={reel} index={i} />
        ))}
      </motion.div>
    </div>
  );
}

// Stats Counter Animation
function StatsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const stats = [
    { value: "500+", label: "Reels Delivered", icon: Zap },
    { value: "4.85/5", label: "Rating", icon: Star },
  ]

  return (
    <div ref={ref} className="flex items-center justify-center gap-8 sm:gap-12">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/20 flex items-center justify-center border border-cyan-500/30">
            <stat.icon className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-yellow-400 via-cyan-500 to-fuchsia-500 text-transparent bg-clip-text">
              {stat.value}
            </div>
            <div className="text-gray-400 text-xs">{stat.label}</div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// Main Page Component
export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const headerBg = useTransform(scrollYProgress, [0, 0.1], ["rgba(0,0,0,0.2)", "rgba(0,0,0,0.8)"])

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-fuchsia-500 origin-left z-50"
      />

      {/* Navigation */}
      <motion.header
        style={{ backgroundColor: headerBg }}
        className="fixed w-full max-w-[95%] sm:max-w-[90%] md:max-w-5xl left-1/2 -translate-x-1/2 z-40 rounded-full border border-cyan-500/30 mt-4 backdrop-blur-md"
      >
        <nav className="mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 sm:h-16 md:h-20">
            <a href="#" className="flex items-center flex-shrink-0">
              <img src="/flashlogo.png" alt="Flash Logo" className="h-16 sm:h-20 md:h-24 w-auto object-contain" />
            </a>

            <div className="hidden md:flex items-center gap-8">
              <Link href="/pricing" className="text-white/80 hover:text-white transition-colors">Pricing</Link>
              <Link href="/services" className="text-white/80 hover:text-white transition-colors">Services</Link>
              <a href="#process" className="text-white/80 hover:text-white transition-colors">Process</a>
              <a href="#testimonials" className="text-white/80 hover:text-white transition-colors">Testimonials</a>
              <Link href="/about" className="text-white/80 hover:text-white transition-colors">About</Link>
            </div>

            <div className="hidden md:block">
              <Link href="/booking">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white px-6 py-2.5 rounded-full font-medium"
                >
                  Book Now
                </motion.button>
              </Link>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-black/95 backdrop-blur-lg rounded-b-3xl overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1">
                <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block text-white/80 hover:text-white hover:bg-white/5 py-3 px-3 rounded-xl text-base transition-colors">About</Link>
                <Link href="/pricing" onClick={() => setMobileMenuOpen(false)} className="block text-white/80 hover:text-white hover:bg-white/5 py-3 px-3 rounded-xl text-base transition-colors">Pricing</Link>
                <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="block text-white/80 hover:text-white hover:bg-white/5 py-3 px-3 rounded-xl text-base transition-colors">Services</Link>
                <a href="#process" onClick={() => setMobileMenuOpen(false)} className="block text-white/80 hover:text-white hover:bg-white/5 py-3 px-3 rounded-xl text-base transition-colors">Process</a>
                <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="block text-white/80 hover:text-white hover:bg-white/5 py-3 px-3 rounded-xl text-base transition-colors">Testimonials</a>
                <Link href="/booking" onClick={() => setMobileMenuOpen(false)} className="block pt-2">
                  <button className="w-full bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white px-6 py-3 rounded-full font-medium text-base">
                    Book Now
                  </button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Hero Section */}
      <section className="relative z-0 min-h-screen flex items-center overflow-hidden">
        {/* Cinematic Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
            style={{ backgroundImage: "url('/hero-bg.png')" }}
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
        </div>

        {/* Background Effects (Subtle gradient overlay) */}
        <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-900/20 via-transparent to-cyan-900/20 pointer-events-none -z-10" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:pt-24 md:pt-32 pb-12 sm:pb-16 md:pb-20 relative z-10">
          <div className="flex flex-col items-center justify-center text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-2 sm:mb-3 md:mb-4"
            >
              <span className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/20 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium whitespace-nowrap">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                We Shoot. We Edit. Instant Delivery
              </span>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-5xl px-4 sm:px-6"
            >
              {/* Main Heading */}
              <div className="text-center">
                <h1 className="text-2xl xs:text-3xl sm:text-5xl lg:text-7xl font-bold leading-tight text-white">
                  <span className="bg-gradient-to-r from-white via-gray-100 to-gray-300 text-transparent bg-clip-text">Editara</span> For All Your
                </h1>
                <h1 className="text-2xl xs:text-3xl sm:text-5xl lg:text-7xl font-bold leading-normal text-white mt-1 sm:mt-2 min-h-[2rem] sm:min-h-[3rem] lg:min-h-[4.5rem] flex items-center justify-center">
                  <FlipWords />
                </h1>
              </div>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-gray-400 text-sm sm:text-base lg:text-xl mb-3 sm:mb-5 lg:mb-6 mt-2 sm:mt-3 lg:mt-4 text-center px-2"
              >
                Professional Reels, Delivered Before Your Event Wraps<br />
                <span className="text-white font-medium">Film. Edit. Post. All in Real-Time</span>
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-2.5 sm:gap-4 justify-center px-2 sm:px-4"
              >
                <Link href="/booking" className="w-full sm:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(236, 72, 153, 0.5)" }}
                    whileTap={{ scale: 0.95 }}
                    className="relative bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold flex items-center justify-center gap-2 overflow-hidden group text-sm sm:text-base"
                  >
                    <span className="relative z-10">Reserve Now</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 to-cyan-500"
                      initial={{ x: "100%" }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </Link>
                <Link href="/creator" className="w-full sm:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
                    whileTap={{ scale: 0.95 }}
                    className="border-2 border-cyan-500/50 text-white w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold transition-colors text-sm sm:text-base"
                  >
                    Become a Creator
                  </motion.button>
                </Link>
              </motion.div>

              {/* Stats */}
              <div className="mt-4 sm:mt-8 lg:mt-12">
                <StatsSection />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="py-8 sm:py-12 bg-gradient-to-b from-black to-fuchsia-900/10">
        <div className="container mx-auto px-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
          <a 
            href="https://www.instagram.com/editara.in?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mb-2"
          >
            <Instagram className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold text-sm">@editara.in</span>
            </a>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Stay Connected on <span className="bg-gradient-to-r from-fuchsia-400 via-cyan-500 to-yellow-400 text-transparent bg-clip-text">Instagram</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              Explore our recent projects and behind-the-scenes moments
            </p>
          </motion.div>
        </div>

        {/* Instagram Posts Carousel */}
        <InstagramFeed />
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gradient-to-b from-black to-fuchsia-900/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
              <span className="px-4 py-2 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full text-sm font-semibold">
                Bestsellers
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
                Clear, <span className="font-['Instrument_Serif'] font-normal italic">Honest Pricing</span>
              </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <PricingCard
              title="Hourly Plan"
              subtitle="QUICK, PROFESSIONAL, PERFECT"
              description="Perfect for capturing a single moment with cinematic quality."
              originalPrice="₹1,999"
              price="₹1,499"
              features={[
                "1 Hour Shoot",
                "1 Edited Reel Delivered",
                "1 Reel Maker Onsite",
                "Shot on Latest iPhones",
                "Watermark Included"
              ]}
            />
            <PricingCard
              title="Half Day Plan"
              subtitle="CAPTURE EVERY MOMENT"
              description="Extended coverage for events that need more time, more memories, more magic."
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
              popular
            />
            <PricingCard
              title="Full Day Plan"
              subtitle="COMPLETE COVERAGE"
              description="All-day coverage for weddings, conferences, and major celebrations."
              originalPrice="₹12,999"
              price="₹10,000"
              features={[
                "Up to 8 hours of cinematic coverage",
                "6 polished reels delivered instantly",
                "3 dedicated creators with pro equipment",
                "Full raw footage access",
                "Shot on latest iPhone technology",
                "Trending music & effects included"
              ]}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-black relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] -translate-x-1/2" />
          <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-fuchsia-500/10 rounded-full blur-[120px] translate-x-1/2" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full text-sm font-medium mb-6"
            >
              Why Editara?
            </motion.div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5">
              <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                Content That
              </span>{' '}
              <span className="bg-gradient-to-r from-yellow-400 via-cyan-500 to-fuchsia-500 bg-clip-text text-transparent">
                Inspires People
              </span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
              We don&apos;t just film moments. We transform them into memories that get shared, saved, and treasured.
            </p>
            <p className="text-cyan-400 font-semibold text-base mt-2">
              Transparent Pricing. Reels starting ₹ 1,499
            </p>
          </motion.div>

          {/* Features Grid - 3x2 Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
              <FeatureCard
                icon={Video}
                title="Instant Delivery"
                description="Leave with finished reels before your event wraps. No delays, no follow-ups."
                index={0}
              />
              <FeatureCard
                icon={FileKey}
                title="Full Ownership"
                description="Final reels + raw footage. All yours. No restrictions, ever."
                index={1}
              />
              <FeatureCard
                icon={Award}
                title="Vetted Creators"
                description="Every creator passes our quality screening. Only professionals join our network."
                index={2}
              />
              <FeatureCard
                icon={RefreshCw}
                title="Free Revisions"
                description="Not quite right? We refine until you love it. 2 revisions on every reel."
                index={3}
              />
              <FeatureCard
                icon={BadgeDollarSign}
                title="Clear Pricing"
                description="Reels starting ₹1,999. No surprise fees, no hidden costs. What you see is what you pay."
                index={4}
              />
              <FeatureCard
                icon={Lock}
                title="Safe Backup"
                description="Your content stays protected on encrypted cloud storage. Always accessible, always secure."
                index={5}
              />
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 bg-gradient-to-b from-black to-fuchsia-900/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
              <span className="px-4 py-2 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full text-sm font-semibold">
                How It Works
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
                From Idea to <span className="font-['Instrument_Serif'] font-normal italic">Brilliance</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                A smooth journey from your first message to reels you'll love. Six steps, zero hassle.
              </p>
          </motion.div>

          <ProcessTimeline />
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-b from-fuchsia-900/10 to-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
              <span className="px-4 py-2 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full text-sm font-semibold">
                Testimonials
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
                Trusted by <span className="font-['Instrument_Serif'] font-normal italic">Hundreds</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Real experiences from real clients who felt the Editara difference.
              </p>
          </motion.div>

          <TestimonialsCarousel />
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking" className="py-20 bg-gradient-to-b from-black to-fuchsia-900/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden"
          >
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-fuchsia-500/10 rounded-full blur-3xl" />
            
            <div className="grid md:grid-cols-2 gap-12 relative z-10">
              {/* Left Side - Content */}
              <div className="space-y-6">
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
                >
                  Your Event Deserves{" "}
                  <span className="font-['Instrument_Serif'] font-normal italic text-cyan-400">
                    Content on Demand
                  </span>
                </motion.h2>
                
                <h3 className="text-xl md:text-2xl text-gray-300">
                  Let <span className="text-cyan-400 font-semibold">Editara</span> Preserve Your Memories
                </h3>
                
                <p className="text-gray-400 leading-relaxed">
                  Share your event details and we'll connect you with the ideal creator. Weddings, corporate gatherings, celebrations. We manage it all with cinematic excellence.
                </p>
                
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/20 flex items-center justify-center border border-cyan-500/30">
                      <Phone className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <a href="tel:+916303128505" className="hover:text-cyan-400 transition-colors">+91 6303128505</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/20 flex items-center justify-center border border-cyan-500/30">
                      <Mail className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <a href="mailto:editarateam@gmail.com" className="hover:text-cyan-400 transition-colors">editarateam@gmail.com</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/20 flex items-center justify-center border border-cyan-500/30">
                      <MapPin className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <span>Hyderabad, Telangana</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vertical Divider */}
              <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-[80%] bg-gradient-to-b from-transparent via-white/20 to-transparent" />

              {/* Right Side - Form */}
              <BookingForm />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-b from-fuchsia-900/10 to-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
              <span className="px-4 py-2 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full text-sm font-semibold">
                FAQs
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
                Have Questions? <span className="font-['Instrument_Serif'] font-normal italic">We're Here</span>
              </h2>
          </motion.div>

          <FAQSection />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-gradient-to-b from-black to-gray-900 border-t border-white/10 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="flex flex-col items-start">
              <a href="#" className="cursor-pointer">
                <img src="/flashlogo.png" alt="Editara Logo" className="h-20 sm:h-24 w-auto object-contain mb-6 hover:opacity-80 transition-opacity" />
              </a>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Filmed. Edited. Delivered. Before you leave. Experience content creation at the speed of celebration.
              </p>
              <div className="flex gap-3">
                <a href="https://www.instagram.com/editara.in?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center hover:bg-cyan-500/30 transition-colors">
                  <Instagram className="w-5 h-5 text-cyan-400" />
                </a>
                <a href="https://wa.me/916303128505?text=Hi%20Editara!%20I'm%20interested%20in%20your%20instant%20reel%20services.%20Can%20you%20please%20share%20more%20details?" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center hover:bg-cyan-500/30 transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-cyan-400">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </a>
                <a href="tel:+916303128505" className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center hover:bg-cyan-500/30 transition-colors">
                  <Phone className="w-5 h-5 text-cyan-400" />
                </a>
                <a href="mailto:editarateam@gmail.com" className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center hover:bg-cyan-500/30 transition-colors">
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
              <div className="space-y-3 text-gray-400 text-sm">
                <a href="mailto:editarateam@gmail.com" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                  <Mail className="w-4 h-4 text-cyan-400" />
                  editarateam@gmail.com
                </a>
                <a href="https://wa.me/916303128505?text=Hi%20Editara!%20I'm%20interested%20in%20your%20instant%20reel%20services.%20Can%20you%20please%20share%20more%20details?" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                  <Phone className="w-4 h-4 text-cyan-400" />
                  +91 6303128505
                </a>
                <a href="https://maps.google.com/?q=Hyderabad" target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-cyan-400 transition-colors">
                  <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
                  <span>Hyderabad</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
            <p>© 2026 - Editara</p>
            <p className="mt-1">Built by <a href="https://umas.pro" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">umas.pro</a></p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Chat Popup */}
      <WhatsAppChat />
    </div>
  )
}
