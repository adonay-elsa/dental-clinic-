'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { Calendar, Clock, User, Mail, Phone, MessageSquare } from 'lucide-react'

type FormData = {
  name: string
  phone: string
  email: string
  date: string
  time: string
  service: string
  message: string
}

const services = [
  'Teeth Cleaning',
  'Dental Fillings',
  'Root Canal',
  'Tooth Extraction',
  'Dental Crowns',
  'Dental Bridges',
  'Tooth Implants',
  'Dentures',
  'Braces',
  'Clear Aligners',
  'Teeth Whitening',
  'Children\'s Dentistry',
  'Gum Disease Treatment',
  'Dental Veneers',
  'Smile Makeover',
  'Emergency Dental Care',
]

export default function Appointment() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>()

  const onSubmit = (data: FormData) => {
    toast.success('Appointment request submitted successfully! We will contact you shortly.')
    reset()
  }

  return (
    <section id="appointment" className="section-padding bg-primary relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Book Appointment</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-3 mb-6 font-poppins">
              Schedule Your Visit Today
            </h2>
            <p className="text-white/90 text-lg mb-8 leading-relaxed">
              Ready to transform your smile? Book an appointment with us today and take the first step towards better oral health.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Calendar className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Easy Scheduling</h3>
                  <p className="text-white/80 text-sm">Choose your preferred date and time online.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Flexible Hours</h3>
                  <p className="text-white/80 text-sm">We offer convenient hours including weekends.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Quick Confirmation</h3>
                  <p className="text-white/80 text-sm">We will confirm your appointment within 24 hours.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-3xl p-8 shadow-2xl">
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-dark mb-2" htmlFor="name">Full Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} aria-hidden="true" />
                    <input
                      id="name"
                      type="text"
                      {...register('name', { required: 'Name is required' })}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border ${errors.name ? 'border-red-500' : 'border-soft'} focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all`}
                      placeholder="Your name"
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                  </div>
                  {errors.name && <p id="name-error" className="text-red-500 text-xs mt-1" role="alert">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark mb-2" htmlFor="phone">Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} aria-hidden="true" />
                    <input
                      id="phone"
                      type="tel"
                      {...register('phone', { required: 'Phone is required' })}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border ${errors.phone ? 'border-red-500' : 'border-soft'} focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all`}
                      placeholder="+251 911 234 567"
                      aria-required="true"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                  </div>
                  {errors.phone && <p id="phone-error" className="text-red-500 text-xs mt-1" role="alert">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="mb-6">
                  <label className="block text-sm font-medium text-dark mb-2" htmlFor="email">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} aria-hidden="true" />
                    <input
                      id="email"
                      type="email"
                      {...register('email')}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-soft focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-dark mb-2" htmlFor="date">Preferred Date *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} aria-hidden="true" />
                    <input
                      id="date"
                      type="date"
                      {...register('date', { required: 'Date is required' })}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border ${errors.date ? 'border-red-500' : 'border-soft'} focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all`}
                      aria-required="true"
                      aria-invalid={!!errors.date}
                      aria-describedby={errors.date ? 'date-error' : undefined}
                    />
                  </div>
                  {errors.date && <p id="date-error" className="text-red-500 text-xs mt-1" role="alert">{errors.date.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark mb-2" htmlFor="time">Preferred Time *</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} aria-hidden="true" />
                    <select
                      id="time"
                      {...register('time', { required: 'Time is required' })}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border ${errors.time ? 'border-red-500' : 'border-soft'} focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none`}
                      aria-required="true"
                      aria-invalid={!!errors.time}
                      aria-describedby={errors.time ? 'time-error' : undefined}
                    >
                      <option value="">Select time</option>
                      <option value="morning">Morning (8:00 - 12:00)</option>
                      <option value="afternoon">Afternoon (12:00 - 4:00)</option>
                      <option value="evening">Evening (4:00 - 6:00)</option>
                    </select>
                  </div>
                  {errors.time && <p id="time-error" className="text-red-500 text-xs mt-1" role="alert">{errors.time.message}</p>}
                </div>
              </div>

              <div className="mb-6">
                  <label className="block text-sm font-medium text-dark mb-2" htmlFor="service">Service *</label>
                  <select
                    id="service"
                    {...register('service', { required: 'Please select a service' })}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.service ? 'border-red-500' : 'border-soft'} focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none`}
                    aria-required="true"
                    aria-invalid={!!errors.service}
                    aria-describedby={errors.service ? 'service-error' : undefined}
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                  {errors.service && <p id="service-error" className="text-red-500 text-xs mt-1" role="alert">{errors.service.message}</p>}
              </div>

              <div className="mb-6">
                  <label className="block text-sm font-medium text-dark mb-2" htmlFor="message">Message (Optional)</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 text-gray-400" size={18} aria-hidden="true" />
                    <textarea
                      id="message"
                      {...register('message')}
                      rows={3}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-soft focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                      placeholder="Any additional information..."
                    />
                  </div>
              </div>

              <button type="submit" className="w-full btn-primary py-4 text-lg">
                Book Appointment
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
