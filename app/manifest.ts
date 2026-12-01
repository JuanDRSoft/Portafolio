import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'JuanDRSoft | Desarrollo de Software en Colombia',
    short_name: 'JuanDRSoft',
    description:
      'Estudio de ingeniería y desarrollo de software a medida en Colombia liderado por Juan Diego Ríos Sáenz. Plataformas SaaS, apps móviles y automatización con IA.',
    start_url: '/',
    display: 'standalone',
    background_color: '#070B14',
    theme_color: '#070B14',
    lang: 'es-CO',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon'
      }
    ]
  }
}
