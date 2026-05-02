import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { SmoothScrollProvider } from '@/providers/SmoothScrollProvider'
import { CustomCursor } from '@/providers/CustomCursor'
import { WhatsAppConcierge } from '@/components/molecules/WhatsAppConcierge'

// Typography: Playfair Display (serif headlines) + Inter (body) + JetBrains Mono (specs/data)
const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'AutoPrime | Concessionária Premium — Toyota, Honda, Volkswagen',
    template: '%s | AutoPrime',
  },
  description:
    'Concessionária premium em São Paulo com os melhores veículos Toyota, Honda e Volkswagen. Financiamento facilitado, garantia de procedência e entrega rápida.',
  keywords: ['concessionária', 'toyota', 'honda', 'volkswagen', 'carros novos', 'financiamento', 'São Paulo'],
  authors: [{ name: 'AutoPrime' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'AutoPrime Concessionária',
    title: 'AutoPrime | Concessionária Premium',
    description: 'Veículos Toyota, Honda e Volkswagen com garantia de procedência.',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

// Schema.org structured data
const schemaOrg = {
  '@context': 'https://schema.org',
  '@type': 'AutoDealer',
  name: 'AutoPrime Concessionária',
  description: 'Concessionária premium com Toyota, Honda e Volkswagen em São Paulo.',
  url: 'https://autoprime.com.br',
  telephone: '+5511999999999',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Av. Paulista, 1000',
    addressLocality: 'São Paulo',
    addressRegion: 'SP',
    postalCode: '01310-100',
    addressCountry: 'BR',
  },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '19:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '08:00', closes: '17:00' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable} ${jetbrains.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body className="antialiased bg-background text-text-inverted font-sans overflow-x-hidden">
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
          <WhatsAppConcierge />
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
