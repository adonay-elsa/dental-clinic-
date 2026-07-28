'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Cpu,
  UserCheck,
  ShieldCheck,
  Sofa,
  Wallet,
  Ambulance,
} from 'lucide-react'

const features = [
  {
    icon: Cpu,
    title: 'Modern Technology',
    description: 'State-of-the-art dental equipment and advanced diagnostic tools for precise treatments.',
  },
  {
    icon: UserCheck,
    title: 'Experienced Dentists',
    description: 'Our team consists of certified and highly skilled dental professionals.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe Sterilization',
    description: 'We follow strict sterilization protocols to ensure your safety and peace of mind.',
  },
  {
    icon: Sofa,
    title: 'Comfortable Environment',
    description: 'A welcoming and relaxing atmosphere designed to make your visit comfortable.',
  },
  {
    icon: Wallet,
    title: 'Affordable Care',
    description: 'Quality dental care at prices that fit your budget without compromising on quality.',
  },
  {
    icon: Ambulance,
    title: 'Emergency Services',
    description: 'We provide prompt emergency dental care when you need it most.',
  },
]

export default function WhyChooseUs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section-padding bg-white" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-3 mb-6 font-poppins">
            Your Trusted Dental Care Partner
          </h2>
          <p className="text-gray-600 text-lg">
            We are committed to providing exceptional dental care with a personal touch. Here&apos;s what makes us different.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-light rounded-3xl p-8 transition-all duration-500 hover:shadow-xl group cursor-pointer"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-500">
                <feature.icon className="text-primary group-hover:text-white transition-colors duration-500" size={28} />
              </div>
              <h3 className="text-xl font-semibold font-poppins mb-3 text-dark">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
