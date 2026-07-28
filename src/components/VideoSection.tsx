'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Play, X } from 'lucide-react'
import Image from 'next/image'

interface VideoItem {
  type: 'youtube' | 'mp4' | 'image'
  src: string
  thumbnail: string
  title: string
}

const videos: VideoItem[] = [
  {
    type: 'youtube',
    src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: '/images/video-thumb-1.jpg',
    title: 'Clinic Walkthrough',
  },
  {
    type: 'youtube',
    src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: '/images/video-thumb-2.jpg',
    title: 'Meet Our Team',
  },
]

export default function VideoSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null)

  const renderThumbnail = (video: VideoItem) => (
    <div className="relative w-full h-full">
      {video.type === 'image' ? (
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          className="object-cover"
        />
      ) : (
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          className="object-cover"
        />
      )}
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
        <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
          <Play className="text-white ml-1" size={32} />
        </div>
      </div>
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2">
        <p className="text-dark font-semibold text-sm">{video.title}</p>
      </div>
    </div>
  )

  return (
    <section className="section-padding bg-dark" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Experience Our Center</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-3 mb-6 font-poppins">
            See Our Dental Center
          </h2>
          <p className="text-gray-300 text-lg">
            Take a virtual tour of our modern facility and meet our team.
          </p>
        </motion.div>

        {videos.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Play className="text-white" size={40} />
            </div>
            <p className="text-gray-400 text-lg">Videos coming soon</p>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {videos.map((video, index) => (
              <motion.div
                key={video.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="relative rounded-3xl overflow-hidden aspect-video group cursor-pointer"
                onClick={() => setActiveVideo(video)}
                role="button"
                tabIndex={0}
                aria-label={`Play video: ${video.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActiveVideo(video)
                  }
                }}
              >
                {renderThumbnail(video)}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {activeVideo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Video: ${activeVideo.title}`}
        >
          <button
            onClick={() => setActiveVideo(null)}
            className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors focus:ring-2 focus:ring-primary focus:outline-none"
            aria-label="Close video"
          >
            <X size={24} />
          </button>
          <div className="w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden">
            {activeVideo.type === 'youtube' ? (
              <iframe
                src={`${activeVideo.src}?autoplay=1&mute=1&loop=1&playlist=${activeVideo.src}&controls=0&showinfo=0&rel=0&modestbranding=1`}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen
                title={activeVideo.title}
              />
            ) : activeVideo.type === 'mp4' ? (
              <video
                autoPlay
                loop
                muted
                playsInline
                controls
                className="w-full h-full"
              >
                <source src={activeVideo.src} type="video/mp4" />
              </video>
            ) : (
              <Image
                src={activeVideo.src}
                alt={activeVideo.title}
                fill
                className="object-contain"
              />
            )}
          </div>
        </motion.div>
      )}
    </section>
  )
}
