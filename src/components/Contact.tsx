'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Phone, MapPin, Clock, Map } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="section-padding bg-white" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Contact Us</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-3 mb-6 font-poppins">
            Get In Touch
          </h2>
          <p className="text-gray-600 text-lg">
            Have questions or ready to book an appointment? We would love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-light rounded-3xl p-8 text-center hover:shadow-xl transition-shadow duration-300"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="text-primary" size={28} />
            </div>
            <h3 className="text-xl font-semibold font-poppins mb-3 text-dark">Our Location</h3>
            <p className="text-gray-600 font-medium mb-1">Peacock Dental Ethiopia</p>
            <p className="text-gray-600">Dilla, Ethiopia</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-light rounded-3xl p-8 text-center hover:shadow-xl transition-shadow duration-300"
          >
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="text-secondary" size={28} />
            </div>
            <h3 className="text-xl font-semibold font-poppins mb-3 text-dark">Email Us</h3>
            <a href="mailto:peacockdentalethiopia@gmail.com" className="text-primary hover:underline">
              peacockdentalethiopia@gmail.com
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-light rounded-3xl p-8 text-center hover:shadow-xl transition-shadow duration-300"
          >
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Phone className="text-accent" size={28} />
            </div>
            <h3 className="text-xl font-semibold font-poppins mb-3 text-dark">Call Us</h3>
            <a href="tel:+251911234567" className="text-primary hover:underline">
              +251 911 234 567
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 bg-light rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold font-poppins mb-4 text-dark">Working Hours</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Clock className="text-primary" size={20} />
                  <div>
                    <p className="font-medium text-dark">Monday - Friday</p>
                    <p className="text-gray-600">8:00 AM - 6:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="text-primary" size={20} />
                  <div>
                    <p className="font-medium text-dark">Saturday</p>
                    <p className="text-gray-600">8:00 AM - 2:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="text-gray-400" size={20} />
                  <div>
                    <p className="font-medium text-dark">Sunday</p>
                    <p className="text-gray-500">Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-2 shadow-lg overflow-hidden">
              <div className="w-full h-80 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d99370.6!2d38.515!3d6.515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzAnNTAuNyJTIDfCmy8wNi40IlMw!5e0!3m2!1sen!2set!4v1700000000000!5m2!1sen!2set"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Peacock Dental Ethiopia Location Map"
                  className="rounded-xl"
                  onError={(e) => {
                    const target = e.target as HTMLIFrameElement
                    target.style.display = 'none'
                    const parent = target.parentElement
                    if (parent) {
                      parent.innerHTML = '<div class="flex flex-col items-center justify-center h-full text-gray-500"><Map size={40} class="text-primary mb-3"/><p class="text-center px-4">Peacock Dental Ethiopia<br/>Dilla, Ethiopia<br/><a href="https://maps.google.com" class="text-primary underline mt-2 inline-block">Open in Google Maps</a></p></div>'
                    }
                  }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-3 text-center">
                See our location on the map above or visit us at Dilla, Ethiopia
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
