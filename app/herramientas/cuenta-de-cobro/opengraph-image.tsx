import { createToolOgImage, OG_IMAGE_SIZE } from '@/lib/og'

export const alt = 'Generador de Cuentas de Cobro Gratis en PDF (Colombia) | JuanDRSoft'
export const size = OG_IMAGE_SIZE
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return createToolOgImage({
    badge: 'Formato Colombia · PDF',
    title: 'Generador de Cuentas de Cobro en PDF',
    subtitle:
      'Incluye estructura "DEBE A", valor automático en letras, declaración Art. 437 E.T., datos bancarios y firma digital.',
    footerLeft: 'Personas naturales y freelancers · Firma en pantalla · WhatsApp',
    accentHex: '#22D3EE',
    glowHex: '#0C2D3F'
  })
}
