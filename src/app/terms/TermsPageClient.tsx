'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function TermsPageClient() {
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
            Terms & <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 text-transparent bg-clip-text">Conditions</span>
          </h1>
          <p className="text-gray-400 mb-12">Last updated: March 2026</p>

          <div className="prose prose-invert prose-pink max-w-none space-y-8">
            <section aria-labelledby="acceptance-heading">
              <h2 id="acceptance-heading" className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-300 leading-relaxed">
                By accessing and using Editara&apos;s services, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you may not use our services. Editara reserves the right to modify these terms at any time, and continued use of the service constitutes acceptance of those changes.
              </p>
            </section>

            <section aria-labelledby="services-heading">
              <h2 id="services-heading" className="text-2xl font-bold text-white mb-4">2. Services Description</h2>
              <p className="text-gray-300 leading-relaxed">
                Editara provides instant content creation services including but not limited to video recording, editing, and delivery of reels for events. Our services are performed by trained creators using professional equipment to deliver high-quality content within the agreed timeframe.
              </p>
            </section>

            <section aria-labelledby="booking-heading">
              <h2 id="booking-heading" className="text-2xl font-bold text-white mb-4">3. Booking and Payment</h2>
              <p className="text-gray-300 leading-relaxed">
                All bookings require advance confirmation through our website, Instagram, or WhatsApp. Payment terms will be communicated at the time of booking. Prices are subject to change without prior notice. GST is applicable on all services as per government regulations.
              </p>
            </section>

            <section aria-labelledby="cancellation-heading">
              <h2 id="cancellation-heading" className="text-2xl font-bold text-white mb-4">4. Cancellation Policy</h2>
              <p className="text-gray-300 leading-relaxed">
                Cancellations made 48 hours or more before the scheduled event will receive a full refund. Cancellations within 24-48 hours will receive 50% refund. Cancellations within 24 hours of the event are non-refundable. Rescheduling requests should be made at least 24 hours in advance.
              </p>
            </section>

            <section aria-labelledby="ownership-heading">
              <h2 id="ownership-heading" className="text-2xl font-bold text-white mb-4">5. Content Ownership</h2>
              <p className="text-gray-300 leading-relaxed">
                Clients receive full ownership of both the final edited reels and raw footage. Editara retains the right to use portions of the content for portfolio purposes, marketing materials, and social media promotion unless explicitly declined by the client in writing.
              </p>
            </section>

            <section aria-labelledby="revisions-heading">
              <h2 id="revisions-heading" className="text-2xl font-bold text-white mb-4">6. Revisions and Deliverables</h2>
              <p className="text-gray-300 leading-relaxed">
                Each package includes a specified number of revisions as detailed in the pricing. Additional revisions beyond the included amount may incur extra charges. Deliverables will be provided in standard social media formats unless otherwise specified.
              </p>
            </section>

            <section aria-labelledby="responsibilities-heading">
              <h2 id="responsibilities-heading" className="text-2xl font-bold text-white mb-4">7. Client Responsibilities</h2>
              <p className="text-gray-300 leading-relaxed">
                The client agrees to provide accurate event details, ensure proper access to the venue, and obtain necessary permissions for recording. The client is responsible for ensuring that all individuals being recorded have consented to being filmed.
              </p>
            </section>

            <section aria-labelledby="liability-heading">
              <h2 id="liability-heading" className="text-2xl font-bold text-white mb-4">8. Limitation of Liability</h2>
              <p className="text-gray-300 leading-relaxed">
                Editara shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability shall not exceed the amount paid for the specific service in question. We are not responsible for technical failures beyond our control.
              </p>
            </section>

            <section aria-labelledby="force-heading">
              <h2 id="force-heading" className="text-2xl font-bold text-white mb-4">9. Force Majeure</h2>
              <p className="text-gray-300 leading-relaxed">
                Editara shall not be held responsible for failure to perform services due to circumstances beyond our reasonable control, including but not limited to natural disasters, government actions, pandemics, or equipment failures.
              </p>
            </section>

            <section aria-labelledby="governing-heading">
              <h2 id="governing-heading" className="text-2xl font-bold text-white mb-4">10. Governing Law</h2>
              <p className="text-gray-300 leading-relaxed">
                These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Hyderabad, Telangana.
              </p>
            </section>

            <section aria-labelledby="contact-heading">
              <h2 id="contact-heading" className="text-2xl font-bold text-white mb-4">11. Contact Information</h2>
              <p className="text-gray-300 leading-relaxed">
                For any questions regarding these Terms and Conditions, please contact us at:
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
