'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import Link from 'next/link'

const faqs = [
  {
    question: 'How often should I visit a dentist?',
    answer: 'We recommend visiting the dentist every 6 months for regular checkups and cleanings. This helps prevent dental problems and allows us to catch any issues early when they are easier to treat.',
  },
  {
    question: 'Do you treat children?',
    answer: 'Yes! We provide gentle and friendly dental care for children of all ages. Our team is trained to make dental visits a positive experience for kids, helping them develop good oral hygiene habits early.',
  },
  {
    question: 'How long does teeth whitening take?',
    answer: 'Professional in-office teeth whitening typically takes about 60-90 minutes and can lighten your teeth by several shades. We also offer take-home whitening kits for gradual results over 1-2 weeks.',
  },
  {
    question: 'Can I book an appointment online?',
    answer: 'Yes, you can book an appointment online through our website. Simply fill out the appointment form with your details and preferred time, and our team will confirm your booking.',
  },
  {
    question: 'Do you provide emergency dental care?',
    answer: 'Yes, we provide emergency dental care for issues like severe toothaches, broken teeth, and dental injuries. Please call us immediately if you have a dental emergency, and we will prioritize your care.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept cash, bank transfers, and mobile money payments. We strive to make dental care affordable and offer flexible payment options to suit your needs.',
  },
]

export default function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="section-padding bg-light" ref={ref}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">FAQ</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-3 mb-6 font-poppins">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Find answers to common questions about our dental services, appointments, and procedures.
            </p>
            <Link href="#contact" className="btn-primary inline-flex items-center gap-2">
              Have More Questions? Contact Us
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-dark pr-4">{faq.question}</span>
                  {openIndex === index ? (
                    <ChevronUp className="text-primary flex-shrink-0" size={20} />
                  ) : (
                    <ChevronDown className="text-gray-400 flex-shrink-0" size={20} />
                  )}
                </button>
                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? 'auto' : 0,
                    opacity: openIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
