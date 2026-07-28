'use client'

import { useState, useEffect, useCallback } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Our Dentists', href: '#dentists' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
]

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 50)
  }, [])

  const closeMenu = useCallback(() => {
    setIsMobileMenuOpen(false)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        closeMenu()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isMobileMenuOpen, closeMenu])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-2" aria-label="Peacock Dental Ethiopia Home">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl font-poppins">P</span>
            </div>
            <span className="text-xl font-bold text-dark font-poppins">
              Peacock<span className="text-primary">Dental</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center space-x-8" role="menubar">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                role="menuitem"
                className={`text-sm font-medium transition-colors duration-300 hover:text-primary focus:visible:ring-2 focus:visible:ring-primary rounded ${
                  isScrolled ? 'text-dark' : 'text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+251911234567"
              className={`flex items-center space-x-2 text-sm font-medium transition-colors duration-300 focus:visible:ring-2 focus:visible:ring-primary rounded ${
                isScrolled ? 'text-dark' : 'text-white'
              }`}
              aria-label="Call us at +251 911 234 567"
            >
              <Phone size={16} />
              <span>+251 911 234 567</span>
            </a>
            <Link href="#appointment" className="btn-primary text-sm" aria-label="Book an appointment">
              Book Appointment
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 transition-colors duration-300 focus:visible:ring-2 focus:visible:ring-primary rounded ${
              isScrolled ? 'text-dark' : 'text-white'
            }`}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-soft"
            role="menu"
            aria-label="Mobile navigation"
          >
            <div className="container-custom py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  role="menuitem"
                  className="block py-3 text-dark font-medium hover:text-primary transition-colors focus:visible:ring-2 focus:visible:ring-primary rounded"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="#appointment"
                onClick={closeMenu}
                role="menuitem"
                className="block mt-4 btn-primary text-center"
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
