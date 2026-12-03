import { createToolOgImage, OG_IMAGE_SIZE } from '@/lib/og'

export const alt = 'Calculadora de IVA Colombia Gratis (19% y 5%) | JuanDRSoft'
export const size = OG_IMAGE_SIZE
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return createToolOgImage({
    badge: 'IVA 19% / 5% · ReteFuente',
    title: 'Calculadora de IVA Online (Colombia y LATAM)',
    subtitle:
      'Suma o quita el IVA en segundos, halla la base gravable exacta y simula opcionalmente ReteFuente y ReteIVA paso a paso.',
    footerLeft: 'Base gravable · IVA incluido · ReteIVA · Copia en 1 clic',
    accentHex: '#22D3EE',
    glowHex: '#0C2D3F'
  })
}
