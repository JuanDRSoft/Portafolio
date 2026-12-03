import { createToolOgImage, OG_IMAGE_SIZE } from '@/lib/og'

export const alt = 'Cotizador Gratis Online en PDF | JuanDRSoft'
export const size = OG_IMAGE_SIZE
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return createToolOgImage({
    badge: 'Gratis · PDF + WhatsApp',
    title: 'Cotizador Profesional en PDF Gratis',
    subtitle:
      'Personaliza tu logo, colores, IVA y moneda (COP, USD, EUR, MXN). Descarga el PDF vectorial o compártelo por WhatsApp y enlace directo.',
    footerLeft: 'Sin registro · Guardado local automático · Enlace compartible',
    accentHex: '#60A5FA',
    glowHex: '#102446'
  })
}
