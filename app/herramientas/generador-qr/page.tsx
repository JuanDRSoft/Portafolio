import type { Metadata } from 'next'
import { QrGeneratorStructuredData } from '@/components/StructuredData'
import QrGenerator from '@/components/tools/generador-qr/QrGenerator'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Generador de Códigos QR Gratis con Logo (SVG y PNG HD)',
  description:
    'Crea códigos QR personalizados gratis, sin vencimiento y sin marcas de agua. Genera QR para enlaces web, WhatsApp directo, Wi-Fi, tarjetas de contacto vCard y correo con tu color de marca y logo en SVG vectorial y PNG HD hasta 2048 px.',
  keywords: [
    'generador de códigos QR gratis',
    'crear código QR con logo',
    'generador QR WhatsApp gratis',
    'generador QR Wi-Fi',
    'código QR sin vencimiento',
    'descargar QR en SVG vectorial',
    'generador QR PNG alta resolución',
    'código QR Colombia gratis',
    'JuanDRSoft generador QR'
  ],
  alternates: {
    canonical: `${SITE_URL}/herramientas/generador-qr`,
    languages: {
      'es-CO': `${SITE_URL}/herramientas/generador-qr`,
      es: `${SITE_URL}/herramientas/generador-qr`
    }
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: `${SITE_URL}/herramientas/generador-qr`,
    title: 'Generador de Códigos QR de Marca Gratis (SVG y PNG HD) | JuanDRSoft',
    description:
      'Genera códigos QR estáticos sin caducidad para Web, WhatsApp, Wi-Fi y vCard con tu logo y colores de marca. Descarga gratis en SVG vectorial y PNG HD.'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Generador de Códigos QR Gratis con Logo (SVG y PNG HD) | JuanDRSoft',
    description:
      'Crea códigos QR profesionales sin marcas de agua ni vencimiento para Web, WhatsApp, Wi-Fi y contactos.'
  }
}

export default function GeneradorQrPage() {
  return (
    <>
      <QrGeneratorStructuredData />
      <QrGenerator />
    </>
  )
}
