'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { Calendar } from 'lucide-react'

const dentists = [
  {
    name: 'Dr. Abebe Kebede',
    specialty: 'General Dentistry',
    experience: '15+ years',
    bio: 'Dr. Abebe is the founder and lead dentist at Peacock Dental Ethiopia with over 15 years of experience in comprehensive dental care.',
    languages: ['Amharic', 'English', 'Afaan Oromo'],
    qualifications: ['DDS - Addis Ababa University', 'Fellowship in Cosmetic Dentistry', 'Member of Ethiopian Dental Association'],
    image: '/images/dentist.svg',
  },
  {
    name: 'Dr. Tigist Haile',
    specialty: 'Orthodontics',
    experience: '10+ years',
    bio: 'Dr. Tigist specializes in orthodontics and has helped hundreds of patients achieve perfectly aligned smiles.',
    languages: ['Amharic', 'English'],
    qualifications: ['DDS - Jimma University', 'Masters in Orthodontics', 'Invisalign Certified Provider'],
    image: '/images/dentist.svg',
  },
  {
    name: 'Dr. Yohannes Bekele',
    specialty: 'Oral Surgery',
    experience: '12+ years',
    bio: 'Dr. Yohannes is an expert in oral surgery and implantology, bringing advanced surgical techniques to our clinic.',
    languages: ['Amharic', 'English', 'Afaan Oromo'],
    qualifications: ['DDS - Hawassa University', 'Fellowship in Oral Surgery', 'Implantology Certification'],
    image: '/images/dentist.svg',
  },
]

export default function Dentists() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="dentists" className="section-padding bg-white" ref={ref} aria-labelledby="dentists-heading">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Team</span>
          <h2 id="dentists-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-3 mb-6 font-poppins">
            Meet Our Expert Dentists
          </h2>
          <p className="text-gray-600 text-lg">
            Our team of experienced and certified dental professionals is dedicated to providing you with the best care.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dentists.map((dentist, index) => (
            <motion.div
              key={dentist.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="bg-light rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={dentist.image}
                  alt={dentist.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    const parent = target.parentElement
                    if (parent) {
                      parent.style.background = 'linear-gradient(135deg, #0077B6 0%, #00B4D8 50%, #2ECC71 100%)'
                      parent.innerHTML = '<div class="flex items-center justify-center h-full"><span class="text-white font-poppins font-bold text-lg">' + dentist.name.split(' ').pop() + '</span></div>'
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block bg-secondary text-white text-xs px-3 py-1 rounded-full">
                    {dentist.specialty}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold font-poppins mb-1 text-dark">
                  {dentist.name}
                </h3>
                <p className="text-primary font-medium text-sm mb-3">{dentist.experience}</p>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{dentist.bio}</p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-dark mb-2">Languages</h4>
                  <div className="flex flex-wrap gap-2">
                    {dentist.languages.map((lang) => (
                      <span key={lang} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-dark mb-2">Qualifications</h4>
                  <ul className="space-y-1">
                    {dentist.qualifications.map((qual) => (
                      <li key={qual} className="text-xs text-gray-600 flex items-start gap-2">
                        <span className="text-accent mt-0.5">•</span>
                        {qual}
                      </li>
                    ))}
                  </ul>
                </div>

                <a href="#appointment" className="btn-primary w-full text-center flex items-center justify-center gap-2" aria-label={`Book appointment with ${dentist.name}`}>
                  <Calendar size={16} />
                  Book Appointment
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
