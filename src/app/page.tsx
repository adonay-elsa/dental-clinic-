import Hero from '@/components/Hero'
import About from '@/components/About'
import Statistics from '@/components/Statistics'
import WhyChooseUs from '@/components/WhyChooseUs'
import Services from '@/components/Services'
import Dentists from '@/components/Dentists'
import Gallery from '@/components/Gallery'
import VideoSection from '@/components/VideoSection'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import Appointment from '@/components/Appointment'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Statistics />
      <WhyChooseUs />
      <Services />
      <Dentists />
      <Gallery />
      <VideoSection />
      <Testimonials />
      <FAQ />
      <Appointment />
      <Contact />
    </main>
  )
}
