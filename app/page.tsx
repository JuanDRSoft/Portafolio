import type { Metadata } from 'next'
import Portfolio from '@/components/Portfolio'
import { HomeStructuredData } from '@/components/StructuredData'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'JuanDRSoft | Desarrollo de Software en Colombia · Juan Diego Ríos Sáenz',
  description:
    'Desarrollo de software a medida en Colombia con JuanDRSoft (Juan Diego Ríos Sáenz). Plataformas SaaS, aplicaciones web y móviles, mapas logísticos y automatización con IA. Casos de éxito: Proclinica, GLE Smartsales, Celuweb 2.0, Tumbust, Gol Manager y Nbases.',
  alternates: {
    canonical: SITE_URL,
    languages: {
      'es-CO': SITE_URL,
      es: SITE_URL
    }
  }
}

export default function Home() {
  return (
    <>
      <HomeStructuredData />
      <Portfolio />
    </>
  )
}
