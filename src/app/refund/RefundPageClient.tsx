'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function RefundPageClient() {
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
            Refund <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 text-transparent bg-clip-text">Policy</span>
          </h1>
          <p className="text-gray-400 mb-12">Last updated: March 2026</p>

          <div className="prose prose-invert prose-pink max-w-none space-y-8">
            <section aria-labelledby="overview-heading">
              <h2 id="overview-heading" className="text-2xl font-bold text-white mb-4">1. Overview</h2>
              <p className="text-gray-300 leading-relaxed">
                At Editara, we strive to deliver exceptional content that exceeds your expectations. This Refund Policy outlines the circumstances under which refunds may be issued and the process for requesting a refund.
              </p>
            </section>

            <section aria-labelledby="schedule-heading">
              <h2 id="schedule-heading" className="text-2xl font-bold text-white mb-4">2. Cancellation & Refund Schedule</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Refund eligibility depends on the timing of your cancellation request:
              </p>
              
              <div className="bg-white/5 rounded-xl p-6 border border-white/10 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-green-400 font-bold text-lg">48+</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">48+ Hours Before Event</h3>
                    <p className="text-gray-400">Full refund (100%) - No questions asked</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-yellow-400 font-bold text-lg">24-48</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">24-48 Hours Before Event</h3>
                    <p className="text-gray-400">Partial refund (50%) - Covers preparation costs</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-red-400 font-bold text-lg">&lt;24</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Less Than 24 Hours</h3>
                    <p className="text-gray-400">No refund - Creator already assigned and resources allocated</p>
                  </div>
                </div>
              </div>
            </section>

            <section aria-labelledby="quality-heading">
              <h2 id="quality-heading" className="text-2xl font-bold text-white mb-4">3. Service Quality Issues</h2>
              <p className="text-gray-300 leading-relaxed">
                If you&apos;re unsatisfied with the quality of delivered content, please follow these steps:
              </p>
              <ul className="text-gray-300 mt-4 space-y-2">
                <li><strong>Step 1:</strong> Contact us within 48 hours of receiving your deliverables</li>
                <li><strong>Step 2:</strong> Provide specific feedback on what doesn&apos;t meet expectations</li>
                <li><strong>Step 3:</strong> Allow us to address concerns through revisions (included in your package)</li>
                <li><strong>Step 4:</strong> If issues persist after revisions, partial refunds may be considered</li>
              </ul>
            </section>

            <section aria-labelledby="non-delivery-heading">
              <h2 id="non-delivery-heading" className="text-2xl font-bold text-white mb-4">4. Non-Delivery Scenarios</h2>
              <p className="text-gray-300 leading-relaxed">
                Full refunds will be issued in the following circumstances:
              </p>
              <ul className="text-gray-300 mt-4 space-y-2">
                <li>Creator fails to arrive at the scheduled event</li>
                <li>Complete technical failure resulting in no deliverables</li>
                <li>Event cancellation by Editara (due to unforeseen circumstances)</li>
                <li>Double booking error on our end</li>
              </ul>
            </section>

            <section aria-labelledby="rescheduling-heading">
              <h2 id="rescheduling-heading" className="text-2xl font-bold text-white mb-4">5. Rescheduling Policy</h2>
              <p className="text-gray-300 leading-relaxed">
                Need to reschedule instead of cancel? We&apos;ve got you covered:
              </p>
              <ul className="text-gray-300 mt-4 space-y-2">
                <li><strong>24+ hours notice:</strong> Free rescheduling, subject to availability</li>
                <li><strong>Less than 24 hours:</strong> May incur a rescheduling fee of 15% of booking value</li>
                <li><strong>Multiple reschedules:</strong> After 2 reschedules, standard cancellation policy applies</li>
              </ul>
            </section>

            <section aria-labelledby="process-heading">
              <h2 id="process-heading" className="text-2xl font-bold text-white mb-4">6. Refund Process</h2>
              <p className="text-gray-300 leading-relaxed">
                Once your refund is approved:
              </p>
              <ul className="text-gray-300 mt-4 space-y-2">
                <li>Refunds are processed within 5-7 business days</li>
                <li>Amount will be credited to the original payment method</li>
                <li>You&apos;ll receive email confirmation once processed</li>
                <li>Bank processing times may vary (additional 3-5 business days)</li>
              </ul>
            </section>

            <section aria-labelledby="contact-heading">
              <h2 id="contact-heading" className="text-2xl font-bold text-white mb-4">7. Contact Us</h2>
              <p className="text-gray-300 leading-relaxed">
                To request a refund or discuss your options, reach out to us:
              </p>
              <ul className="text-gray-300 mt-4 space-y-2">
                <li>Email: <a href="mailto:editarateam@gmail.com" className="text-cyan-400 hover:underline">editarateam@gmail.com</a></li>
                <li>Phone: <a href="tel:+916303128505" className="text-cyan-400 hover:underline">+91 6303128505</a></li>
                <li>WhatsApp: <a href="https://wa.me/916303128505?text=Hi%20Editara!%20I%20have%20a%20refund%20request.%20Can%20you%20please%20assist?" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Message us directly</a></li>
                <li>Location: Hyderabad, Telangana, India</li>
              </ul>
            </section>
          </div>
        </motion.div>
      </article>
    </div>
  )
}
