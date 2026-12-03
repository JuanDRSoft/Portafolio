import { createToolOgImage, OG_IMAGE_SIZE } from '@/lib/og'

export const alt = 'Generador de Códigos de Barras Gratis Online (Code 128, EAN-13, UPC) | JuanDRSoft'
export const size = OG_IMAGE_SIZE
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return createToolOgImage({
    badge: 'Code 128 · EAN-13 · UPC',
    title: 'Generador de Códigos de Barras Online',
    subtitle:
      'Calcula automáticamente el dígito de control GS1, añade nombre y precio del producto o imprime hasta 30 etiquetas por lotes.',
    footerLeft: 'SVG Vectorial · PNG hasta 4× · Compatible con impresoras térmicas',
    accentHex: '#60A5FA',
    glowHex: '#102446'
  })
}
