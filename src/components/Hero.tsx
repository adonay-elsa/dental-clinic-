'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Play, ArrowRight, Check } from 'lucide-react'

interface HeroProps {
  imageSrc?: string
  videoSrc?: string
  youtubeId?: string
}

export default function Hero({ imageSrc = '/images/hero-bg.svg', videoSrc, youtubeId }: HeroProps) {
  const renderBackground = () => {
    if (youtubeId) {
      return (
        <div className="absolute inset-0">
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&showinfo=0&rel=0&modestbranding=1`}
            className="w-full h-full object-cover"
            allow="autoplay; encrypted-media"
            allowFullScreen
            style={{ pointerEvents: 'none' }}
            title="Hero background video"
          />
          <div className="absolute inset-0 bg-primary/70" />
        </div>
      )
    }
    if (videoSrc) {
      return (
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-primary/70" />
        </div>
      )
    }
    return (
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${imageSrc})` }}
      >
        <div className="absolute inset-0 bg-primary/70" />
      </div>
    )
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden" aria-labelledby="hero-heading">
      {renderBackground()}

      <div className="container-custom relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h1 id="hero-heading" className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 font-poppins leading-tight">
              Your Smile Is{' '}
              <span className="text-secondary">Our Priority</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed max-w-2xl"
          >
            Experience world-class dental care with advanced technology, compassionate professionals, and personalized treatment designed to keep your smile healthy for life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <Link href="#appointment" className="btn-primary flex items-center gap-2">
              Book Appointment
              <ArrowRight size={18} />
            </Link>
            <Link href="#services" className="btn-secondary bg-white/10 border-white text-white hover:bg-white hover:text-primary">
              View Services
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            className="flex flex-wrap gap-6 md:gap-8"
          >
            {[
              'Modern Equipment',
              'Certified Dentists',
              'Emergency Care',
              'Family Dentistry',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-white">
                <div className="w-5 h-5 bg-accent rounded-full flex items-center justify-center">
                  <Check size={12} className="text-white" />
                </div>
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  )
}
