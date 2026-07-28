'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { Star, Quote } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const testimonials = [
  {
    name: 'Hanna Tesfaye',
    treatment: 'Dental Implants',
    rating: 5,
    text: 'The best dental experience I\'ve ever had. The team at Peacock Dental is professional, caring, and the results are amazing. I finally have my smile back!',
    image: '/images/testimonial.svg',
  },
  {
    name: 'Samuel Girma',
    treatment: 'Root Canal & Crown',
    rating: 5,
    text: 'I was nervous about my root canal, but Dr. Abebe and the team made me feel completely at ease. The procedure was painless and the follow-up care was excellent.',
    image: '/images/testimonial.svg',
  },
  {
    name: 'Marta Bekele',
    treatment: 'Teeth Whitening',
    rating: 5,
    text: 'My teeth look incredible after the whitening treatment! The staff was friendly and professional throughout. Highly recommend Peacock Dental to everyone.',
    image: '/images/testimonial.svg',
  },
  {
    name: 'David Tadesse',
    treatment: 'Braces',
    rating: 5,
    text: 'My son got braces here and the results are fantastic. The orthodontist is patient and explains everything clearly. Worth every penny!',
    image: '/images/testimonial.svg',
  },
  {
    name: 'Sara Mohammed',
    treatment: 'Children\'s Dentistry',
    rating: 5,
    text: 'My daughter actually looks forward to going to the dentist now! The team is wonderful with children and makes the experience fun and stress-free.',
    image: '/images/testimonial.svg',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="testimonials" className="section-padding bg-white" ref={ref} aria-labelledby="testimonials-heading">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 id="testimonials-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-3 mb-6 font-poppins">
            What Our Patients Say
          </h2>
          <p className="text-gray-600 text-lg">
            Don&apos;t just take our word for it. Here&apos;s what our patients have to say about their experience.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="bg-light rounded-3xl p-8 h-full flex flex-col">
                  <div className="flex items-center gap-1 mb-4" role="img" aria-label={`${testimonial.rating} out of 5 stars`}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-yellow-400" size={18} />
                    ))}
                  </div>

                  <div className="relative mb-4 flex-1">
                    <Quote className="text-primary/20 absolute -top-2 -left-2" size={40} />
                    <p className="text-gray-600 italic relative z-10 pl-6">
                      &quot;{testimonial.text}&quot;
                    </p>
                  </div>

                  <div className="flex items-center gap-4 mt-6 pt-6 border-t border-soft">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          const parent = target.parentElement
                          if (parent) {
                            parent.style.background = '#0077B6'
                            parent.innerHTML = '<div class="flex items-center justify-center h-full text-white font-poppins font-bold text-sm">' + testimonial.name.split(' ').map(n => n[0]).join('') + '</div>'
                          }
                        }}
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-dark">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.treatment}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
