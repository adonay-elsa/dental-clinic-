'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { Heart, Target, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section-padding bg-light" ref={ref} aria-labelledby="about-heading">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/about-clinic.svg"
                alt="Peacock Dental Ethiopia Clinic exterior"
                width={600}
                height={500}
                className="w-full h-[500px] object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                  const parent = target.parentElement
                  if (parent) {
                    parent.style.background = 'linear-gradient(135deg, #0077B6 0%, #00B4D8 50%, #2ECC71 100%)'
                    parent.innerHTML = '<div class="flex items-center justify-center h-full"><span class="text-white font-poppins font-bold text-lg">Peacock Dental Clinic</span></div>'
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl">
              <div className="text-4xl font-bold text-primary font-poppins">10+</div>
              <div className="text-sm text-gray-600">Years Experience</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h2 id="about-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-3 mb-6 font-poppins">
              Welcome to Peacock Dental Ethiopia
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Peacock Dental Ethiopia provides comprehensive dental care using modern technology and compassionate treatment. We serve children, adults, and families in Dilla with preventive, restorative, cosmetic, and emergency dental services in a clean and welcoming environment.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Heart className="text-primary" size={24} />
                </div>
                <h3 className="text-lg font-semibold font-poppins mb-2">Our Mission</h3>
                <p className="text-gray-600 text-sm">
                  Deliver affordable, high-quality dental care with compassion and integrity.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4">
                  <Target className="text-secondary" size={24} />
                </div>
                <h3 className="text-lg font-semibold font-poppins mb-2">Our Vision</h3>
                <p className="text-gray-600 text-sm">
                  Become one of Ethiopia&apos;s most trusted dental clinics through excellence and innovation.
                </p>
              </div>
            </div>

            <Link href="#services" className="btn-primary inline-flex items-center gap-2">
              Explore Our Services
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
