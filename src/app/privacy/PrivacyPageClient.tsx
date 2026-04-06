'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPageClient() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-4">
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

      <article className="max-w-4xl mx-auto relative z-10">
        {/* Back Button */}
        <Link href="/">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05, x: -5 }}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
            aria-label="Back to Home"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            <span>Back to Home</span>
          </motion.button>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Privacy <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 text-transparent bg-clip-text">Policy</span>
          </h1>
          <p className="text-gray-400 mb-12">Last updated: March 2026</p>

          <div className="prose prose-invert prose-pink max-w-none space-y-8">
            <section aria-labelledby="collect-heading">
              <h2 id="collect-heading" className="text-2xl font-bold text-white mb-4">1. Information We Collect</h2>
              <p className="text-gray-300 leading-relaxed">
                Editara collects information you provide directly to us, including:
              </p>
              <ul className="text-gray-300 mt-4 space-y-2">
                <li><strong>Personal Information:</strong> Name, phone number, email address, and event location</li>
                <li><strong>Event Details:</strong> Event type, date, venue, and any special instructions</li>
                <li><strong>Payment Information:</strong> Transaction details for billing purposes</li>
                <li><strong>Communication Records:</strong> Messages, emails, and feedback you share with us</li>
              </ul>
            </section>

            <section aria-labelledby="content-heading">
              <h2 id="content-heading" className="text-2xl font-bold text-white mb-4">2. Content Data</h2>
              <p className="text-gray-300 leading-relaxed">
                When you use our services, we collect and temporarily store:
              </p>
              <ul className="text-gray-300 mt-4 space-y-2">
                <li>Video footage and images captured during your event</li>
                <li>Edited reels and final deliverables</li>
                <li>Raw footage files until delivery is confirmed</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                All content is stored securely and encrypted. After successful delivery and confirmation, raw footage is retained for 30 days before permanent deletion, unless you request extended storage.
              </p>
            </section>

            <section aria-labelledby="usage-heading">
              <h2 id="usage-heading" className="text-2xl font-bold text-white mb-4">3. How We Use Your Information</h2>
              <p className="text-gray-300 leading-relaxed">
                We use the information we collect to:
              </p>
              <ul className="text-gray-300 mt-4 space-y-2">
                <li>Provide and improve our content creation services</li>
                <li>Process bookings and communicate about your event</li>
                <li>Send promotional communications (with your consent)</li>
                <li>Respond to inquiries and provide customer support</li>
                <li>Improve our services and develop new offerings</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section aria-labelledby="sharing-heading">
              <h2 id="sharing-heading" className="text-2xl font-bold text-white mb-4">4. Information Sharing</h2>
              <p className="text-gray-300 leading-relaxed">
                We do not sell your personal information. We may share your information only in the following circumstances:
              </p>
              <ul className="text-gray-300 mt-4 space-y-2">
                <li><strong>Service Providers:</strong> With creators assigned to your event to fulfill the service</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong>Business Transfers:</strong> In connection with merger, acquisition, or sale of assets</li>
                <li><strong>With Your Consent:</strong> For any other purpose with your explicit permission</li>
              </ul>
            </section>

            <section aria-labelledby="security-heading">
              <h2 id="security-heading" className="text-2xl font-bold text-white mb-4">5. Data Security</h2>
              <p className="text-gray-300 leading-relaxed">
                We implement industry-standard security measures to protect your data:
              </p>
              <ul className="text-gray-300 mt-4 space-y-2">
                <li>End-to-end encryption for all stored content</li>
                <li>Secure cloud storage with enterprise-grade protection</li>
                <li>Access controls limiting data to authorized personnel only</li>
                <li>Regular security audits and updates</li>
              </ul>
            </section>

            <section aria-labelledby="rights-heading">
              <h2 id="rights-heading" className="text-2xl font-bold text-white mb-4">6. Your Rights</h2>
              <p className="text-gray-300 leading-relaxed">
                You have the right to:
              </p>
              <ul className="text-gray-300 mt-4 space-y-2">
                <li><strong>Access:</strong> Request a copy of your personal data we hold</li>
                <li><strong>Correction:</strong> Request correction of inaccurate information</li>
                <li><strong>Deletion:</strong> Request deletion of your data (subject to legal requirements)</li>
                <li><strong>Opt-out:</strong> Unsubscribe from marketing communications at any time</li>
                <li><strong>Data Portability:</strong> Receive your content in a standard format</li>
              </ul>
            </section>

            <section aria-labelledby="cookies-heading">
              <h2 id="cookies-heading" className="text-2xl font-bold text-white mb-4">7. Cookies and Tracking</h2>
              <p className="text-gray-300 leading-relaxed">
                Our website may use cookies and similar tracking technologies to enhance your browsing experience for remembering preferences, analyzing website traffic, and improving functionality.
              </p>
            </section>

            <section aria-labelledby="contact-heading">
              <h2 id="contact-heading" className="text-2xl font-bold text-white mb-4">8. Contact Us</h2>
              <p className="text-gray-300 leading-relaxed">
                For any questions or concerns about this Privacy Policy, please contact us:
              </p>
              <ul className="text-gray-300 mt-4 space-y-2">
                <li>Email: <a href="mailto:editarateam@gmail.com" className="text-cyan-400 hover:underline">editarateam@gmail.com</a></li>
                <li>Phone: <a href="tel:+916303128505" className="text-cyan-400 hover:underline">+91 6303128505</a></li>
                <li>Location: Hyderabad, Telangana, India</li>
              </ul>
            </section>
          </div>
        </motion.div>
      </article>
    </div>
  )
}
