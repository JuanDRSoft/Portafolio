import type { Metadata } from 'next'
import { IvaCalculatorStructuredData } from '@/components/StructuredData'
import IvaCalculator from '@/components/tools/calculadora-iva/IvaCalculator'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Calculadora de IVA Colombia Gratis (Sumar y Quitar IVA 19% y 5%)',
  description:
    'Calcula gratis el IVA en Colombia (19% y 5%) y LATAM al instante. Suma el IVA a un precio base o quita/extrae el IVA de un valor total, con opción de ReteFuente, ReteIVA, fórmula paso a paso y copia rápida para WhatsApp.',
  keywords: [
    'calculadora de IVA Colombia',
    'sacar IVA 19% Colombia',
    'quitar IVA a un precio',
    'extraer IVA 19% fórmula',
    'calcular base gravable IVA',
    'calculadora IVA y retención en la fuente',
    'calculadora ReteIVA Colombia',
    'calcular IVA 5% Colombia',
    'JuanDRSoft calculadora IVA'
  ],
  alternates: {
    canonical: `${SITE_URL}/herramientas/calculadora-iva`,
    languages: {
      'es-CO': `${SITE_URL}/herramientas/calculadora-iva`,
      es: `${SITE_URL}/herramientas/calculadora-iva`
    }
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: `${SITE_URL}/herramientas/calculadora-iva`,
    title: 'Calculadora de IVA Online Colombia (19% y 5%) + ReteFuente | JuanDRSoft',
    description:
      'Suma o extrae el IVA de cualquier monto al instante, calcula la base gravable exacta y simula ReteFuente y ReteIVA.'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Calculadora de IVA Colombia Gratis (19% y 5%) | JuanDRSoft',
    description:
      'Suma o quita el IVA en segundos con fórmula exacta, ReteFuente y ReteIVA opcionales.'
  }
}

export default function CalculadoraIvaPage() {
  return (
    <>
      <IvaCalculatorStructuredData />
      <IvaCalculator />
    </>
  )
}
