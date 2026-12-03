import { createToolOgImage, OG_IMAGE_SIZE } from '@/lib/og'

export const alt = 'Generador de Códigos QR de Marca Gratis (SVG y PNG HD) | JuanDRSoft'
export const size = OG_IMAGE_SIZE
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return createToolOgImage({
    badge: 'SVG Vectorial + PNG HD',
    title: 'Generador de Códigos QR de Marca',
    subtitle:
      'Crea QR estáticos sin vencimiento para Web, WhatsApp, Wi-Fi y tarjetas vCard con tu logo y colores corporativos.',
    footerLeft: 'Sin caducidad · Sin marcas de agua · Hasta 2048 px',
    accentHex: '#A78BFA',
    glowHex: '#241447'
  })
}
