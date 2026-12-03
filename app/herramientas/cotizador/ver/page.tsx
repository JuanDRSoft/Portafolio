import type { Metadata } from 'next'
import { Suspense } from 'react'
import SharedQuoteViewer from '@/components/tools/cotizador/SharedQuoteViewer'

export const metadata: Metadata = {
  title: 'Cotización Compartida',
  description: 'Vista de cotización comercial generada con el Cotizador de JuanDRSoft.',
  robots: {
    index: false,
    follow: false
  }
}

export default function VerCotizacionPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#070B14] pt-32 pb-24 flex items-center justify-center text-sm text-slate-400">
          Cargando cotización...
        </main>
      }
    >
      <SharedQuoteViewer />
    </Suspense>
  )
}
