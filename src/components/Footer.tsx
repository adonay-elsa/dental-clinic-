'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Clock, Heart } from 'lucide-react'

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Our Dentists', href: '#dentists' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
]

const services = [
  'Teeth Cleaning',
  'Dental Fillings',
  'Root Canal',
  'Tooth Extraction',
  'Dental Crowns',
  'Dental Implants',
  'Braces',
  'Teeth Whitening',
]

export default function Footer() {
  return (
    <footer className="bg-dark text-white" role="contentinfo">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl font-poppins">P</span>
              </div>
              <span className="text-xl font-bold font-poppins">
                Peacock<span className="text-secondary">Dental</span>
              </span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Providing world-class dental care in Dilla, Ethiopia. Your smile is our priority.
              We are committed to delivering affordable, high-quality dental services with
              modern technology and compassionate professionals.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors focus:visible:ring-2 focus:visible:ring-primary focus:visible:ring-offset-2"
                aria-label="Visit our Facebook page"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors focus:visible:ring-2 focus:visible:ring-primary focus:visible:ring-offset-2"
                aria-label="Visit our Instagram page"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors focus:visible:ring-2 focus:visible:ring-primary focus:visible:ring-offset-2"
                aria-label="Visit our Twitter page"
              >
                <Twitter size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold font-poppins mb-6">Quick Links</h3>
            <ul className="space-y-3" role="list">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-300 hover:text-secondary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold font-poppins mb-6">Our Services</h3>
            <ul className="space-y-3" role="list">
              {services.map((service) => (
                <li key={service}>
                  <Link href="#services" className="text-gray-300 hover:text-secondary transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold font-poppins mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-secondary mt-1 flex-shrink-0" />
                <span className="text-gray-300">Dilla, Ethiopia</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-secondary mt-1 flex-shrink-0" />
                <a href="mailto:peacockdentalethiopia@gmail.com" className="text-gray-300 hover:text-secondary transition-colors">
                  peacockdentalethiopia@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={18} className="text-secondary mt-1 flex-shrink-0" />
                <span className="text-gray-300">+251 911 234 567</span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock size={18} className="text-secondary mt-1 flex-shrink-0" />
                <div className="text-gray-300">
                  <p>Mon-Fri: 8:00 AM - 6:00 PM</p>
                  <p>Sat: 8:00 AM - 2:00 PM</p>
                  <p>Sun: Closed</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-2">
            <Heart size={14} className="text-secondary" />
            &copy; {new Date().getFullYear()} Peacock Dental Ethiopia. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
