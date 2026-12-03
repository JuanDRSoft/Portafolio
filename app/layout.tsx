import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import { SEO_KEYWORDS, SITE_CONFIG, SITE_URL } from '@/lib/seo'
import './globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta-sans',
  subsets: ['latin']
})

const jetBrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin']
})

export const viewport: Viewport = {
  themeColor: '#070B14',
  colorScheme: 'dark'
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'JuanDRSoft | Desarrollo de Software en Colombia · Juan Diego Ríos Sáenz',
    template: '%s | JuanDRSoft'
  },
  description:
    'JuanDRSoft es un estudio de desarrollo de software en Colombia liderado por Juan Diego Ríos Sáenz. Creamos plataformas SaaS, apps móviles, sistemas de mapas y automatización con IA. Experiencia en Celuweb, SOLUTIO, Proclinica, GLE Smartsales, Tumbust, Gol Manager y Nbases.',
  keywords: SEO_KEYWORDS,
  authors: [{ name: SITE_CONFIG.founderName, url: `${SITE_URL}/about-us` }],
  creator: SITE_CONFIG.founderName,
  publisher: SITE_CONFIG.brandName,
  applicationName: SITE_CONFIG.brandFullName,
  category: 'technology',
  icons: {
    icon: [{ url: '/icon.png', type: 'image/png' }],
    shortcut: '/icon.png',
    apple: '/icon.png'
  },
  alternates: {
    canonical: '/',
    languages: {
      'es-CO': '/',
      es: '/'
    }
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  openGraph: {
    type: 'website',
    locale: SITE_CONFIG.locale,
    url: SITE_URL,
    siteName: SITE_CONFIG.brandFullName,
    title: 'JuanDRSoft | Desarrollo de Software a Medida en Colombia · SaaS e IA',
    description:
      'Estudio de ingeniería y desarrollo de software desde Colombia (Armenia, Quindío) para América y Europa, liderado por Juan Diego Ríos Sáenz.'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JuanDRSoft | Desarrollo de Software en Colombia · Juan Diego Ríos Sáenz',
    description:
      'Software a medida, plataformas SaaS, apps móviles y automatizaciones con IA desde Colombia para el mundo.'
  },
  other: {
    'geo.region': 'CO-QUI',
    'geo.placename': 'Armenia, Quindío, Colombia',
    'geo.position': '4.533889;-75.681111',
    ICBM: '4.533889, -75.681111'
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
        }
      }
    : {})
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-CO" className="scroll-smooth">
      <body
        className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} font-sans antialiased bg-[#070B14] text-[#F8FAFC] selection:bg-blue-500/30 selection:text-blue-200 overflow-x-hidden`}
      >
        <GoogleAnalytics />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
