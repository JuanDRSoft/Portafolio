import type { Metadata } from 'next'
import { RoiCalculatorStructuredData } from '@/components/StructuredData'
import RoiCalculator from '@/components/tools/calculadora-roi/RoiCalculator'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Calculadora de ROI para Automatización e IA Gratis (Reporte PDF)',
  description:
    'Calcula gratis el retorno de inversión (ROI), tiempo de recuperación (Payback), horas liberadas y ahorro anual al automatizar procesos de tu empresa con software a medida, WhatsApp, n8n e Inteligencia Artificial. Descarga el reporte ejecutivo en PDF.',
  keywords: [
    'calculadora de ROI automatización',
    'calculadora ROI inteligencia artificial',
    'calcular ahorro automatización procesos',
    'retorno de inversión software a medida',
    'ROI automatización WhatsApp n8n',
    'calculadora payback automatización Colombia',
    'JuanDRSoft calculadora ROI'
  ],
  alternates: {
    canonical: `${SITE_URL}/herramientas/calculadora-roi-automatizacion`,
    languages: {
      'es-CO': `${SITE_URL}/herramientas/calculadora-roi-automatizacion`,
      es: `${SITE_URL}/herramientas/calculadora-roi-automatizacion`
    }
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: `${SITE_URL}/herramientas/calculadora-roi-automatizacion`,
    title: 'Calculadora de ROI para Automatización e IA Gratis | JuanDRSoft',
    description:
      'Simula tu ahorro mensual, horas liberadas, punto de equilibrio y proyección a 12 y 36 meses. Exporta un reporte ejecutivo en PDF listo para gerencia.'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Calculadora de ROI para Automatización e IA | JuanDRSoft',
    description:
      'Estima el ahorro anual, Payback y flujo de caja de automatizar procesos con IA y software a medida.'
  }
}

export default function CalculadoraRoiPage() {
  return (
    <>
      <RoiCalculatorStructuredData />
      <RoiCalculator />
    </>
  )
}
