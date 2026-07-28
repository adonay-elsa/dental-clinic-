'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, X, Clock, Tag, Calendar } from 'lucide-react'

interface ServiceDetail {
  title: string
  description: string
  longDescription: string
  image: string
  benefits: string[]
  duration: string
  priceRange: string
}

const services: ServiceDetail[] = [
  {
    title: 'Teeth Cleaning',
    description: 'Professional cleaning to remove plaque and tartar for healthier gums and brighter smiles.',
    longDescription: 'Our professional teeth cleaning service uses advanced ultrasonic technology to remove plaque and tartar buildup that regular brushing cannot reach. Our dental hygienists provide a gentle, thorough cleaning experience tailored to your needs. This procedure helps prevent gum disease, cavities, and bad breath while leaving your teeth looking naturally bright.',
    image: '/images/service-cleaning.jpg',
    benefits: ['Prevents gum disease', 'Removes stubborn plaque', 'Brightens teeth naturally', 'Freshens breath', 'Early cavity detection'],
    duration: '45-60 minutes',
    priceRange: '500 - 1,500 ETB',
  },
  {
    title: 'Dental Fillings',
    description: 'Restore decayed teeth with natural-looking composite fillings.',
    longDescription: 'Dental fillings restore teeth damaged by decay back to their normal function and shape. We use tooth-colored composite resin fillings that blend seamlessly with your natural teeth. The procedure involves removing the decayed portion of the tooth, cleaning the affected area, and filling it with the composite material.',
    image: '/images/service-fillings.jpg',
    benefits: ['Tooth-colored aesthetics', 'Natural appearance', 'Durable and long-lasting', 'Minimal tooth removal', 'Immediate function restoration'],
    duration: '30-60 minutes',
    priceRange: '800 - 3,000 ETB',
  },
  {
    title: 'Root Canal',
    description: 'Advanced endodontic treatment to save infected teeth and relieve pain.',
    longDescription: 'Root canal treatment is necessary when the pulp inside your tooth becomes infected or inflamed. Our experienced endodontists use modern techniques and anesthesia to ensure a comfortable experience. The procedure removes the infected pulp, cleans and disinfects the inside of the tooth, and seals it to prevent further infection.',
    image: '/images/service-rootcanal.jpg',
    benefits: ['Saves natural tooth', 'Relieves pain', 'Prevents abscess', 'Restores normal function', 'Avoids extraction'],
    duration: '60-90 minutes',
    priceRange: '2,000 - 5,000 ETB',
  },
  {
    title: 'Tooth Extraction',
    description: 'Safe and painless tooth removal with proper aftercare guidance.',
    longDescription: 'When a tooth is severely damaged or decayed and cannot be saved, extraction may be the best option. Our dentists ensure a comfortable, virtually painless procedure with minimal recovery time. We provide detailed aftercare instructions to ensure proper healing and discuss tooth replacement options.',
    image: '/images/service-extraction.jpg',
    benefits: ['Painless procedure', 'Minimal recovery time', 'Aftercare guidance provided', 'Tooth replacement options discussed', 'Safe and sterile environment'],
    duration: '20-45 minutes',
    priceRange: '500 - 2,500 ETB',
  },
  {
    title: 'Dental Crowns',
    description: 'Custom-made crowns to restore damaged or weakened teeth.',
    longDescription: 'Dental crowns are tooth-shaped caps placed over damaged teeth to restore their shape, size, strength, and appearance. We use high-quality materials including porcelain and ceramic for a natural look. The crown covers the entire visible portion of the tooth above the gum line.',
    image: '/images/service-crowns.jpg',
    benefits: ['Restores tooth strength', 'Natural appearance', 'Protects weakened teeth', 'Long-lasting durability', 'Improves chewing function'],
    duration: '2 visits (1-2 weeks apart)',
    priceRange: '3,000 - 8,000 ETB',
  },
  {
    title: 'Dental Bridges',
    description: 'Replace missing teeth with natural-looking fixed bridges.',
    longDescription: 'Dental bridges literally bridge the gap created by one or more missing teeth. A bridge is made up of two or more crowns for the teeth on either side of the gap with false teeth in between. This restores your ability to chew and speak properly and prevents remaining teeth from shifting.',
    image: '/images/service-bridges.jpg',
    benefits: ['Restores your smile', 'Maintains face shape', 'Prevents teeth shifting', 'Restores chewing ability', 'Durable and fixed solution'],
    duration: '2-3 visits',
    priceRange: '5,000 - 15,000 ETB',
  },
  {
    title: 'Tooth Implants',
    description: 'Permanent tooth replacement solutions with dental implants.',
    longDescription: 'Dental implants are the gold standard for tooth replacement. They provide a strong foundation for fixed or removable replacement teeth that are made to match your natural teeth. Our implantologists use state-of-the-art technology for precise placement and optimal results.',
    image: '/images/service-implants.jpg',
    benefits: ['Permanent solution', 'Looks and feels like natural teeth', 'Prevents bone loss', 'No adjacent teeth affected', 'High success rate'],
    duration: '3-6 months (healing included)',
    priceRange: '8,000 - 25,000 ETB',
  },
  {
    title: 'Dentures',
    description: 'Custom-fitted complete or partial dentures for restored function.',
    longDescription: 'Dentures are removable replacements for missing teeth and surrounding tissues. We offer both complete and partial dentures customized to fit comfortably and look natural. Our dentures are designed to restore your ability to eat and speak with confidence.',
    image: '/images/service-dentures.jpg',
    benefits: ['Restored chewing ability', 'Improved speech', 'Natural appearance', 'Custom-fitted for comfort', 'Affordable tooth replacement'],
    duration: '2-4 visits over 3-6 weeks',
    priceRange: '3,000 - 12,000 ETB',
  },
  {
    title: 'Braces',
    description: 'Traditional and modern orthodontic solutions for perfectly aligned teeth.',
    longDescription: 'Traditional metal braces remain one of the most effective orthodontic treatments for correcting crooked teeth, overbites, underbites, and other alignment issues. Our orthodontists create personalized treatment plans using high-quality brackets and wires for efficient tooth movement.',
    image: '/images/service-braces.jpg',
    benefits: ['Effective for complex cases', 'Precise tooth control', 'Proven track record', 'Affordable option', 'Customizable with colored bands'],
    duration: '12-36 months',
    priceRange: '10,000 - 35,000 ETB',
  },
  {
    title: 'Clear Aligners',
    description: 'Invisible orthodontic treatment for a discreet smile transformation.',
    longDescription: 'Clear aligners provide a modern, discreet alternative to traditional braces. These custom-made, removable trays gradually shift your teeth into the desired position. They are nearly invisible, comfortable, and allow you to maintain your normal oral hygiene routine throughout treatment.',
    image: '/images/service-aligners.jpg',
    benefits: ['Nearly invisible', 'Removable for eating', 'Comfortable to wear', 'Shorter treatment time', 'Easy oral hygiene maintenance'],
    duration: '6-18 months',
    priceRange: '15,000 - 50,000 ETB',
  },
  {
    title: 'Teeth Whitening',
    description: 'Professional whitening treatments for a brighter, more confident smile.',
    longDescription: 'Our professional teeth whitening treatments use safe, effective bleaching agents to lighten the color of your teeth by several shades. We offer both in-office power whitening for immediate results and take-home kits for gradual whitening. The procedure is non-invasive and produces dramatic results.',
    image: '/images/service-whitening.jpg',
    benefits: ['Dramatic results', 'Professional-grade products', 'Safe for enamel', 'Custom-fitted trays available', 'Instant boost to confidence'],
    duration: '30-90 minutes (in-office)',
    priceRange: '1,000 - 3,500 ETB',
  },
  {
    title: "Children\'s Dentistry",
    description: 'Gentle and fun dental care designed specifically for children.',
    longDescription: 'Our children\'s dentistry services focus on making dental visits enjoyable and educational for kids. We provide gentle, caring treatment in a child-friendly environment. Our team specializes in early preventive care, fluoride treatments, sealants, and habit counseling to ensure your child develops a lifetime of good oral health.',
    image: '/images/service-kids.jpg',
    benefits: ['Child-friendly environment', 'Preventive care focus', 'Fluoride treatments', 'Sealant application', 'Positive dental experiences'],
    duration: '30-60 minutes',
    priceRange: '300 - 1,200 ETB',
  },
  {
    title: 'Gum Disease Treatment',
    description: 'Comprehensive periodontal care to treat and prevent gum disease.',
    longDescription: 'Gum disease is a serious condition that can lead to tooth loss if left untreated. Our periodontal treatments range from deep cleaning (scaling and root planing) to advanced surgical procedures. We create personalized treatment plans to stop the progression of gum disease and restore your gum health.',
    image: '/images/service-gum.jpg',
    benefits: ['Prevents tooth loss', 'Reduces inflammation', 'Stops disease progression', 'Improves oral health', 'Fresh breath restoration'],
    duration: '45-90 minutes',
    priceRange: '1,500 - 5,000 ETB',
  },
  {
    title: 'Dental Veneers',
    description: 'Thin porcelain shells to enhance the appearance of your teeth.',
    longDescription: 'Dental veneers are thin, custom-made shells of tooth-colored material designed to cover the front surface of teeth. They are an excellent solution for improving the appearance of chipped, stained, misaligned, or gapped teeth. Our porcelain veneers are naturally looking and highly resistant to stains.',
    image: '/images/service-veneers.jpg',
    benefits: ['Dramatic cosmetic improvement', 'Natural appearance', 'Stain resistant', 'Minimal tooth preparation', 'Long-lasting results'],
    duration: '2-3 visits',
    priceRange: '4,000 - 12,000 ETB per tooth',
  },
  {
    title: 'Smile Makeover',
    description: 'Complete smile transformation with multiple cosmetic procedures.',
    longDescription: 'A smile makeover is a comprehensive treatment plan that combines multiple cosmetic and restorative dental procedures to transform your smile. After a thorough consultation, our team designs a personalized plan that may include whitening, veneers, bonding, crowns, or orthodontics to achieve your dream smile.',
    image: '/images/service-makeover.jpg',
    benefits: ['Complete transformation', 'Personalized treatment plan', 'Boosts confidence', 'Addresses multiple concerns', 'Comprehensive approach'],
    duration: '3-12 months (varies by plan)',
    priceRange: 'Custom quote based on plan',
  },
  {
    title: 'Emergency Dental Care',
    description: 'Immediate care for dental emergencies when you need it most.',
    longDescription: 'Dental emergencies can happen at any time, and prompt care is essential. We offer emergency dental services for severe toothaches, broken or knocked-out teeth, lost fillings or crowns, abscesses, and other urgent dental issues. Our team prioritizes emergency patients to provide quick relief and effective treatment.',
    image: '/images/service-emergency.jpg',
    benefits: ['Same-day emergency appointments', 'Prompt pain relief', 'After-hours availability', 'Trauma management', 'Warm and urgent care'],
    duration: 'Varies by emergency',
    priceRange: '500 - 5,000 ETB',
  },
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null)

  return (
    <section id="services" className="section-padding bg-light" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-3 mb-6 font-poppins">
            Comprehensive Dental Care
          </h2>
          <p className="text-gray-600 text-lg">
            From routine checkups to advanced cosmetic procedures, we offer a full range of dental services.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    const parent = target.parentElement
                    if (parent) {
                      parent.style.background = 'linear-gradient(135deg, #0077B6 0%, #00B4D8 50%, #2ECC71 100%)'
                      parent.innerHTML = `<div class="flex items-center justify-center h-full"><span class="text-white font-poppins font-bold text-lg">${service.title}</span></div>`
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold font-poppins mb-2 text-dark group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    setSelectedService(service)
                  }}
                  className="inline-flex items-center text-primary text-sm font-medium group-hover:gap-2 transition-all focus:outline-none focus:ring-2 focus:ring-primary rounded"
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn More <ArrowRight size={16} className="ml-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/70 flex items-center justify-center p-4"
            onClick={() => setSelectedService(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Service details: ${selectedService.title}`}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-56 overflow-hidden rounded-t-3xl">
                <Image
                  src={selectedService.image}
                  alt={selectedService.title}
                  fill
                  className="object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    const parent = target.parentElement
                    if (parent) {
                      parent.style.background = 'linear-gradient(135deg, #0077B6 0%, #00B4D8 50%, #2ECC71 100%)'
                      parent.innerHTML = `<div class="flex items-center justify-center h-full"><span class="text-white font-poppins font-bold text-xl">${selectedService.title}</span></div>`
                    }
                  }}
                />
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors focus:ring-2 focus:ring-primary focus:outline-none"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-8">
                <h2 className="text-2xl font-bold font-poppins text-dark mb-4">{selectedService.title}</h2>
                <p className="text-gray-600 leading-relaxed mb-6">{selectedService.longDescription}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-3 bg-light rounded-xl p-4">
                    <Clock className="text-primary" size={20} />
                    <div>
                      <p className="text-sm text-gray-500">Duration</p>
                      <p className="font-medium text-dark text-sm">{selectedService.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-light rounded-xl p-4">
                    <Tag className="text-secondary" size={20} />
                    <div>
                      <p className="text-sm text-gray-500">Price Range</p>
                      <p className="font-medium text-dark text-sm">{selectedService.priceRange}</p>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold font-poppins text-dark mb-3">Key Benefits</h3>
                  <ul className="space-y-2">
                    {selectedService.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2 text-gray-600 text-sm">
                        <span className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#appointment"
                  onClick={() => setSelectedService(null)}
                  className="btn-primary w-full text-center block"
                >
                  Book This Service
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
