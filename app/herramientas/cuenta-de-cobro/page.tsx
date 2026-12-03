import type { Metadata } from 'next'
import { CuentaCobroStructuredData } from '@/components/StructuredData'
import CuentaCobroGenerator from '@/components/tools/cuenta-de-cobro/CuentaCobroGenerator'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Generador de Cuentas de Cobro Gratis en PDF (Colombia)',
  description:
    'Crea cuentas de cobro profesionales en PDF gratis para personas naturales y freelancers en Colombia. Incluye valor automático en letras, firma digital dibujada o en imagen, datos bancarios, declaración Art. 437 E.T. y envío por WhatsApp.',
  keywords: [
    'generador de cuentas de cobro gratis',
    'hacer cuenta de cobro Colombia PDF',
    'formato cuenta de cobro persona natural',
    'cuenta de cobro con firma digital',
    'plantilla cuenta de cobro Colombia gratis',
    'cuenta de cobro no responsable de IVA',
    'generador cuenta de cobro freelancers Colombia',
    'JuanDRSoft cuenta de cobro'
  ],
  alternates: {
    canonical: `${SITE_URL}/herramientas/cuenta-de-cobro`,
    languages: {
      'es-CO': `${SITE_URL}/herramientas/cuenta-de-cobro`,
      es: `${SITE_URL}/herramientas/cuenta-de-cobro`
    }
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: `${SITE_URL}/herramientas/cuenta-de-cobro`,
    title: 'Generador de Cuentas de Cobro Gratis en PDF (Colombia) | JuanDRSoft',
    description:
      'Crea cuentas de cobro listas para contabilidad con valor en letras automático, firma digital, datos bancarios y descarga gratis en PDF.'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Generador de Cuentas de Cobro Gratis en PDF (Colombia) | JuanDRSoft',
    description:
      'Herramienta gratuita para generar cuentas de cobro profesionales con firma digital, valor en letras y PDF vectorial.'
  }
}

export default function CuentaDeCobroPage() {
  return (
    <>
      <CuentaCobroStructuredData />
      <CuentaCobroGenerator />
    </>
  )
}
