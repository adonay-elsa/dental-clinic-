'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const galleryImages = [
  { src: '/images/gallery.svg', alt: 'Clinic Exterior' },
  { src: '/images/gallery.svg', alt: 'Waiting Area' },
  { src: '/images/gallery.svg', alt: 'Treatment Room' },
  { src: '/images/gallery.svg', alt: 'Modern Equipment' },
  { src: '/images/gallery.svg', alt: 'Reception Area' },
  { src: '/images/gallery.svg', alt: 'Consultation Room' },
  { src: '/images/gallery.svg', alt: 'Sterilization Room' },
  { src: '/images/gallery.svg', alt: 'Happy Patient' },
]

export default function Gallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length)
    }
  }

  return (
    <section id="gallery" className="section-padding bg-light" ref={ref} aria-labelledby="gallery-heading">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Gallery</span>
          <h2 id="gallery-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-3 mb-6 font-poppins">
            Take a Look Inside
          </h2>
          <p className="text-gray-600 text-lg">
            Explore our modern facility and see the comfortable environment we have created for our patients.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.src + index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedImage(index)}
              className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group"
              role="button"
              tabIndex={0}
              aria-label={`View gallery image: ${image.alt}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelectedImage(index)
                }
              }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                  const parent = target.parentElement
                  if (parent) {
                    parent.style.background = 'linear-gradient(135deg, #0077B6 0%, #00B4D8 50%, #2ECC71 100%)'
                    parent.innerHTML = '<div class="flex items-center justify-center h-full text-white font-poppins">Gallery</div>'
                  }
                }}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-sm font-medium">{image.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery image: ${galleryImages[selectedImage].alt}`}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white hover:text-primary transition-colors focus:visible:ring-2 focus:visible:ring-primary rounded p-1"
              aria-label="Close gallery"
            >
              <X size={32} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 text-white hover:text-primary transition-colors focus:visible:ring-2 focus:visible:ring-primary rounded p-1"
              aria-label="Previous image"
            >
              <ChevronLeft size={40} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 text-white hover:text-primary transition-colors focus:visible:ring-2 focus:visible:ring-primary rounded p-1"
              aria-label="Next image"
            >
              <ChevronRight size={40} />
            </button>

            <motion.div
              key={selectedImage}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative max-w-4xl max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                width={1200}
                height={800}
                className="max-h-[80vh] w-auto object-contain rounded-lg"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                  const parent = target.parentElement
                  if (parent) {
                    parent.style.background = 'linear-gradient(135deg, #0077B6 0%, #00B4D8 50%, #2ECC71 100%)'
                    parent.innerHTML = '<div class="flex items-center justify-center h-full text-white font-poppins">Gallery Image</div>'
                  }
                }}
              />
              <p className="text-center text-white mt-4 text-lg">
                {galleryImages[selectedImage].alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
