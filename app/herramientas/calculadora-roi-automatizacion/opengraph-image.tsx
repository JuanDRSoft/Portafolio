import { createToolOgImage, OG_IMAGE_SIZE } from '@/lib/og'

export const alt = 'Calculadora de ROI para Automatización e IA Gratis | JuanDRSoft'
export const size = OG_IMAGE_SIZE
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return createToolOgImage({
    badge: 'Reporte Ejecutivo PDF',
    title: 'Calculadora de ROI para Automatización e IA',
    subtitle:
      'Estima horas liberadas, ahorro anual, tiempo de recuperación (Payback) y flujo neto a 12 y 36 meses para tu operación.',
    footerLeft: 'WhatsApp IA · Finanzas · Logística · Exportable para Gerencia',
    accentHex: '#34D399',
    glowHex: '#0B2F27'
  })
}
