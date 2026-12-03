import type { Metadata } from 'next'
import { BarcodeGeneratorStructuredData } from '@/components/StructuredData'
import BarcodeGenerator from '@/components/tools/generador-codigo-barras/BarcodeGenerator'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Generador de Códigos de Barras Gratis Online (Code 128, EAN-13, UPC)',
  description:
    'Crea códigos de barras profesionales gratis en SVG vectorial y PNG HD para productos, inventario y logística. Soporta Code 128, EAN-13 (Colombia 770), EAN-8, UPC-A, Code 39, ITF-14 y Codabar con dígito de control automático y hoja de etiquetas por lotes.',
  keywords: [
    'generador de códigos de barras gratis',
    'crear código de barras online',
    'generador EAN-13 Colombia',
    'generador Code 128 SVG PNG',
    'etiquetas de código de barras para imprimir',
    'generador UPC-A gratis',
    'código de barras con precio producto',
    'JuanDRSoft código de barras'
  ],
  alternates: {
    canonical: `${SITE_URL}/herramientas/generador-codigo-barras`,
    languages: {
      'es-CO': `${SITE_URL}/herramientas/generador-codigo-barras`,
      es: `${SITE_URL}/herramientas/generador-codigo-barras`
    }
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: `${SITE_URL}/herramientas/generador-codigo-barras`,
    title: 'Generador de Códigos de Barras Gratis (Code 128, EAN-13, UPC) | JuanDRSoft',
    description:
      'Genera códigos de barras nítidos en SVG y PNG HD con cálculo automático de dígito verificador, etiqueta con precio e impresión por lotes.'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Generador de Códigos de Barras Online Gratis | JuanDRSoft',
    description:
      'Crea etiquetas y códigos de barras Code 128, EAN-13, UPC e ITF-14 gratis en SVG vectorial y PNG HD.'
  }
}

export default function GeneradorCodigoBarrasPage() {
  return (
    <>
      <BarcodeGeneratorStructuredData />
      <BarcodeGenerator />
    </>
  )
}
