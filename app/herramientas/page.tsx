import type { Metadata } from 'next'
import { ToolsHubStructuredData } from '@/components/StructuredData'
import ToolsHub from '@/components/tools/ToolsHub'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Herramientas Gratuitas Online para Empresas y Freelancers',
  description:
    'Colección de herramientas web gratuitas desarrolladas por JuanDRSoft: cotizador profesional en PDF, generador de cuentas de cobro en PDF para Colombia, calculadora de IVA (19% y 5%), generador de códigos QR y códigos de barras, y calculadora de ROI para IA.',
  keywords: [
    'herramientas gratis online',
    'cotizador gratis en PDF',
    'generador de cuentas de cobro Colombia',
    'calculadora de IVA Colombia 19%',
    'generador de cotizaciones Colombia',
    'generador de códigos QR gratis con logo',
    'generador de códigos de barras EAN-13 Code 128',
    'calculadora de ROI automatización IA',
    'herramientas para freelancers Colombia',
    'JuanDRSoft herramientas'
  ],
  alternates: {
    canonical: `${SITE_URL}/herramientas`,
    languages: {
      'es-CO': `${SITE_URL}/herramientas`,
      es: `${SITE_URL}/herramientas`
    }
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: `${SITE_URL}/herramientas`,
    title: 'Herramientas Gratuitas Online | JuanDRSoft',
    description:
      'Crea cotizaciones profesionales en PDF, compártelas por WhatsApp o enlace directo y acelera la operación de tu negocio gratis y sin registro.'
  }
}

export default function HerramientasPage() {
  return (
    <>
      <ToolsHubStructuredData />
      <ToolsHub />
    </>
  )
}
