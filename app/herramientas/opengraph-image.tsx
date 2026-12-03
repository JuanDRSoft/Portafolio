import { createToolOgImage, OG_IMAGE_SIZE } from '@/lib/og'

export const alt = 'Herramientas Gratuitas Online para Empresas y Freelancers | JuanDRSoft'
export const size = OG_IMAGE_SIZE
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return createToolOgImage({
    badge: '6 Herramientas Gratis',
    title: 'Herramientas Gratuitas para Acelerar tu Negocio',
    subtitle:
      'Cotizador en PDF, Cuentas de Cobro Colombia, Calculadora de IVA, Códigos QR, Códigos de Barras y Calculadora de ROI para IA.',
    footerLeft: '100% gratis · Sin registro · Privacidad en tu navegador',
    accentHex: '#60A5FA',
    glowHex: '#102446'
  })
}
