import type { Metadata } from 'next'
import { CotizadorStructuredData } from '@/components/StructuredData'
import QuoteGenerator from '@/components/tools/cotizador/QuoteGenerator'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Cotizador Gratis Online en PDF | Crea Cotizaciones Profesionales',
  description:
    'Genera cotizaciones comerciales profesionales en PDF gratis y sin registro. Personaliza tu logo, color de marca, IVA, descuentos y moneda (COP, USD, EUR, MXN) y envíalas por WhatsApp o enlace directo.',
  keywords: [
    'cotizador gratis online',
    'generador de cotizaciones PDF',
    'hacer cotizaciones profesionales Colombia',
    'plantilla cotizacion PDF gratis',
    'cotizador online sin registro',
    'crear cotizacion para enviar por WhatsApp',
    'JuanDRSoft cotizador'
  ],
  alternates: {
    canonical: `${SITE_URL}/herramientas/cotizador`,
    languages: {
      'es-CO': `${SITE_URL}/herramientas/cotizador`,
      es: `${SITE_URL}/herramientas/cotizador`
    }
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: `${SITE_URL}/herramientas/cotizador`,
    title: 'Cotizador Gratis Online en PDF | JuanDRSoft',
    description:
      'Crea cotizaciones comerciales con tu logo, cálculos automáticos de IVA y descuentos, descarga en PDF y envío directo por WhatsApp.'
  }
}

export default function CotizadorPage() {
  return (
    <>
      <CotizadorStructuredData />
      <QuoteGenerator />
    </>
  )
}
