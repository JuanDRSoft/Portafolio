'use client'

import {
  AlertTriangle,
  ArrowRight,
  Download,
  Loader2,
  MessageCircle,
  Printer
} from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'
import { cleanPhoneForWhatsApp, decodeQuoteFromParam } from '@/lib/quote'
import { downloadQuotePdf } from './downloadQuotePdf'
import QuotePreview from './QuotePreview'

export default function SharedQuoteViewer() {
  const searchParams = useSearchParams()
  const rawParam = searchParams.get('q') || ''
  const [isDownloading, setIsDownloading] = useState(false)

  const quote = useMemo(() => decodeQuoteFromParam(rawParam), [rawParam])

  const handleDownload = async () => {
    if (!quote) return
    try {
      setIsDownloading(true)
      await downloadQuotePdf(quote)
    } finally {
      setIsDownloading(false)
    }
  }

  if (!quote) {
    return (
      <main className="min-h-screen bg-[#070B14] pt-32 pb-24 px-4">
        <div className="max-w-lg mx-auto rounded-2xl border border-slate-800 bg-slate-900/70 p-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-white">Enlace de cotización no válido</h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Este enlace está incompleto o fue modificado. Pídele al remitente que te lo comparta
            nuevamente o crea tu propia cotización gratis.
          </p>
          <Link
            href="/herramientas/cotizador"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all"
          >
            <span>Ir al Cotizador Gratis</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
    )
  }

  const issuerPhone = cleanPhoneForWhatsApp(quote.issuer.phone || '')
  const replyWhatsappUrl =
    issuerPhone.length >= 7
      ? `https://wa.me/${issuerPhone}?text=${encodeURIComponent(
          `Hola ${quote.issuer.name || ''}, revisé la cotización ${quote.number || ''} y me gustaría continuar.`
        )}`
      : null

  return (
    <main className="min-h-screen bg-[#070B14] pt-24 pb-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Barra de acciones para el cliente receptor */}
        <div className="mb-6 p-4 rounded-2xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-cyan-400">
              Cotización compartida · {quote.number}
            </p>
            <p className="text-sm font-semibold text-white mt-0.5">
              {quote.issuer.name || 'Cotización comercial'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownload}
              disabled={isDownloading}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
            >
              {isDownloading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>{isDownloading ? 'Generando...' : 'Descargar PDF'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-sm font-medium transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir</span>
            </button>

            {replyWhatsappUrl && (
              <a
                href={replyWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-sm font-semibold transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Responder por WhatsApp</span>
              </a>
            )}
          </div>
        </div>

        {/* Documento */}
        <QuotePreview data={quote} />

        {/* Pie viral discreto */}
        <div className="mt-8 text-center print:hidden">
          <Link
            href="/herramientas/cotizador"
            className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <span>¿Quieres crear tus propias cotizaciones profesionales gratis?</span>
            <span className="text-blue-400 font-semibold inline-flex items-center gap-1">
              Usar el Cotizador de JuanDRSoft <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </main>
  )
}
