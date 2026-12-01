import type { Metadata } from 'next'
import AboutUs from '@/components/AboutUs'
import { AboutStructuredData } from '@/components/StructuredData'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Juan Diego Ríos Sáenz | Sobre Nosotros · Fundador de JuanDRSoft',
  description:
    'Conoce a Juan Diego Ríos Sáenz, Software Developer e Ingeniero Full-Stack en Colombia fundador de JuanDRSoft. Experiencia profesional en Celuweb, SOLUTIO, JThreeAgency y proyectos internacionales en Fiverr.',
  keywords: [
    'Juan Diego Ríos Sáenz',
    'Juan Diego Rios Saenz',
    'JuanDRSoft',
    'desarrollador de software Colombia',
    'ingeniero de desarrollo Colombia',
    'Celuweb',
    'SOLUTIO',
    'JThreeAgency',
    'Fiverr Colombia',
    'Armenia Quindío desarrollador'
  ],
  alternates: {
    canonical: `${SITE_URL}/about-us`,
    languages: {
      'es-CO': `${SITE_URL}/about-us`,
      es: `${SITE_URL}/about-us`
    }
  },
  openGraph: {
    type: 'profile',
    locale: 'es_CO',
    url: `${SITE_URL}/about-us`,
    title: 'Juan Diego Ríos Sáenz | Fundador de JuanDRSoft · Software Developer en Colombia',
    description:
      'Trayectoria profesional en desarrollo de software: Celuweb, SOLUTIO, JThreeAgency, Fiverr y liderazgo técnico en JuanDRSoft.',
    firstName: 'Juan Diego',
    lastName: 'Ríos Sáenz',
    username: 'JuanDRSoft'
  }
}

export default function AboutUsPage() {
  return (
    <>
      <AboutStructuredData />
      <AboutUs />
    </>
  )
}
