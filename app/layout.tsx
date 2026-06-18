import type { Metadata, Viewport } from 'next'
import { Jost, Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import './globals.css'

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

export const metadata: Metadata = {
  title: 'Richmond | Commercial Cleaning Services in Austin, TX',
  description:
    'Professional commercial and warehouse cleaning for businesses that demand precision. Pre-occupancy cleaning, warehouse cleaning, and junk removal in Austin, Texas.',
  keywords: [
    'commercial cleaning',
    'warehouse cleaning',
    'Austin cleaning services',
    'move-in cleaning',
    'post-construction cleaning',
  ],
}

export const viewport: Viewport = {
  themeColor: '#2a2730',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${jost.variable} ${cormorant.variable} font-sans font-light antialiased bg-background text-foreground overflow-x-hidden`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
