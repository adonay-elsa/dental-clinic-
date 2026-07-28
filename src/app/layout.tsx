import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import { Toaster } from 'sonner'
import PageTransition from '@/components/PageTransition'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-poppins' })

export const metadata: Metadata = {
  title: 'Peacock Dental Ethiopia - Healthy Smiles, Confident Lives',
  description: 'Experience world-class dental care in Dilla, Ethiopia. Peacock Dental Ethiopia offers comprehensive dental services with modern technology and compassionate professionals.',
  keywords: 'dental clinic, dentist, Dilla Ethiopia, dental care, teeth cleaning, root canal, implants, braces, whitening',
  openGraph: {
    title: 'Peacock Dental Ethiopia',
    description: 'Healthy Smiles. Confident Lives.',
    type: 'website',
    locale: 'en_ET',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-inter antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[10000] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:font-medium">
          Skip to main content
        </a>
        <PageTransition />
        <Navigation />
        <main id="main-content">{children}</main>
        <Footer />
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  )
}
