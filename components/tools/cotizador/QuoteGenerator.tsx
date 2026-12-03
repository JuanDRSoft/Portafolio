'use client'

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  Copy,
  Download,
  Eye,
  FilePlus2,
  FileText,
  History,
  ImagePlus,
  Link2,
  Loader2,
  MessageCircle,
  Palette,
  PencilLine,
  Plus,
  Printer,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  X
} from 'lucide-react'
import Link from 'next/link'
import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react'
import {
  ACCENT_PRESETS,
  CURRENCY_CONFIG,
  buildWhatsAppQuoteUrl,
  calculateQuoteTotals,
  createDefaultQuote,
  createEmptyItem,
  createItemId,
  createNewQuoteFromIssuer,
  encodeQuoteToParam,
  formatCurrency,
  loadQuoteHistory,
  loadSavedDraft,
  loadSavedIssuer,
  processLogoFile,
  saveDraft,
  saveQuoteHistory
} from '@/lib/quote'
import { DiscountType, QuoteCurrency, QuoteData, QuoteItem, SavedQuoteEntry } from '@/types/tools'
import { downloadQuotePdf } from './downloadQuotePdf'
import QuotePreview from './QuotePreview'

const TAX_PRESETS = [0, 5, 16, 19]

const FAQS = [
  {
    q: '¿Esta herramienta de cotizaciones es realmente gratuita?',
    a: 'Sí, 100% gratis y sin límites de cotizaciones ni marcas de agua obligatorias. Puedes incluso desactivar la firma discreta de JuanDRSoft en las opciones de diseño.'
  },
  {
    q: '¿Dónde se guardan mis datos y los de mis clientes?',
    a: 'Todo funciona directamente en tu navegador. Tu borrador, logo e historial se guardan de forma privada en el almacenamiento local (localStorage) de tu equipo; nunca enviamos tus datos a servidores externos.'
  },
  {
    q: '¿Cómo funciona el enlace compartible sin crear cuenta?',
    a: 'Comprimimos los datos de tu cotización directamente en la URL generada. Cuando tu cliente abre el enlace, ve una vista limpia de la cotización con opción para descargar el PDF o responderte por WhatsApp. (Por tamaño de URL, el logo solo se incluye en el PDF descargado).'
  },
  {
    q: '¿Puedo tener un cotizador a medida conectado a mi inventario o CRM?',
    a: 'Sí. En JuanDRSoft desarrollamos sistemas comerciales a medida con catálogo de productos, usuarios, aprobación en línea, seguimiento de pipeline y envíos automáticos por WhatsApp o correo.'
  }
]

const INPUT_CLASS =
  'w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors'

const LABEL_CLASS = 'block text-xs font-medium text-slate-300 mb-1.5'

export default function QuoteGenerator() {
  const [quote, setQuote] = useState<QuoteData>(() => createDefaultQuote())
  const [hydrated, setHydrated] = useState(false)
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit')
  const [isDownloading, setIsDownloading] = useState(false)
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [history, setHistory] = useState<SavedQuoteEntry[]>([])
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const logoInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    const draft = loadSavedDraft()
    if (draft) {
      setQuote(draft)
    }
    setHistory(loadQuoteHistory())
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    const timer = window.setTimeout(() => {
      saveDraft(quote)
    }, 250)
    return () => window.clearTimeout(timer)
  }, [quote, hydrated])

  const totals = useMemo(() => calculateQuoteTotals(quote), [quote])

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type })
  }

  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), 3500)
    return () => window.clearTimeout(t)
  }, [toast])

  const buildShareUrl = (): string => {
    const encoded = encodeQuoteToParam(quote)
    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://juandrsoft.com'
    return `${origin}/herramientas/cotizador/ver?q=${encoded}`
  }

  const handleDownloadPdf = async () => {
    try {
      setIsDownloading(true)
      await downloadQuotePdf(quote)
      showToast('PDF generado y descargado correctamente.')
    } catch {
      showToast('No se pudo generar el PDF. Intenta usar el botón Imprimir.', 'error')
    } finally {
      setIsDownloading(false)
    }
  }

  const handleCopyShareLink = async () => {
    try {
      const url = buildShareUrl()
      await navigator.clipboard.writeText(url)
      showToast(
        quote.logoDataUrl
          ? 'Enlace copiado. Nota: el logo se incluye al descargar el PDF.'
          : 'Enlace compartible copiado al portapapeles.'
      )
    } catch {
      showToast('No se pudo copiar automáticamente el enlace.', 'error')
    }
  }

  const handleWhatsAppShare = () => {
    const shareUrl = buildShareUrl()
    const waUrl = buildWhatsAppQuoteUrl(quote, totals, shareUrl)
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  const handleLogoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const dataUrl = await processLogoFile(file)
      setQuote((prev) => ({ ...prev, logoDataUrl: dataUrl }))
      showToast('Logo cargado y optimizado para el PDF.')
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'No se pudo procesar el logo.',
        'error'
      )
    } finally {
      e.target.value = ''
    }
  }

  const handleSaveToHistory = () => {
    const entry: SavedQuoteEntry = {
      id: createItemId(),
      savedAt: new Date().toISOString(),
      data: quote
    }
    const updated = [entry, ...history].slice(0, 12)
    setHistory(updated)
    saveQuoteHistory(updated)
    showToast(`Cotización ${quote.number || 'actual'} guardada en tu historial local.`)
  }

  const handleDeleteHistory = (id: string) => {
    const updated = history.filter((item) => item.id !== id)
    setHistory(updated)
    saveQuoteHistory(updated)
  }

  const handleLoadFromHistory = (entry: SavedQuoteEntry) => {
    setQuote(entry.data)
    setHistoryOpen(false)
    showToast(`Cotización ${entry.data.number} cargada en el editor.`)
  }

  const handleNewQuote = () => {
    const savedIssuer = loadSavedIssuer()
    const issuer = savedIssuer?.issuer ?? quote.issuer
    const logo = savedIssuer?.logoDataUrl ?? quote.logoDataUrl
    setQuote((prev) => createNewQuoteFromIssuer(issuer, logo, prev))
    showToast('Nueva cotización iniciada conservando los datos de tu empresa.')
  }

  const handleResetSample = () => {
    setQuote(createDefaultQuote())
    showToast('Plantilla de ejemplo restaurada.')
  }

  const updateIssuer = (field: keyof QuoteData['issuer'], value: string) => {
    setQuote((prev) => ({
      ...prev,
      issuer: { ...prev.issuer, [field]: value }
    }))
  }

  const updateClient = (field: keyof QuoteData['client'], value: string) => {
    setQuote((prev) => ({
      ...prev,
      client: { ...prev.client, [field]: value }
    }))
  }

  const updateItem = (id: string, patch: Partial<QuoteItem>) => {
    setQuote((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, ...patch } : item))
    }))
  }

  const addItem = () => {
    setQuote((prev) => ({
      ...prev,
      items: [...prev.items, createEmptyItem()]
    }))
  }

  const duplicateItem = (item: QuoteItem) => {
    setQuote((prev) => ({
      ...prev,
      items: [...prev.items, { ...item, id: createItemId() }]
    }))
  }

  const removeItem = (id: string) => {
    setQuote((prev) => ({
      ...prev,
      items: prev.items.length > 1 ? prev.items.filter((i) => i.id !== id) : [createEmptyItem()]
    }))
  }

  const moveItem = (index: number, direction: -1 | 1) => {
    setQuote((prev) => {
      const target = index + direction
      if (target < 0 || target >= prev.items.length) return prev
      const copy = [...prev.items]
      const [moved] = copy.splice(index, 1)
      copy.splice(target, 0, moved)
      return { ...prev, items: copy }
    })
  }

  return (
    <main className="relative min-h-screen bg-[#070B14] pt-24 pb-24">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55 print:hidden" />

      {/* Toast flotante */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-medium shadow-2xl backdrop-blur-xl print:hidden ${
            toast.type === 'error'
              ? 'bg-red-950/90 border-red-500/40 text-red-100'
              : 'bg-slate-900/95 border-emerald-500/40 text-emerald-100'
          }`}
        >
          <Check className="w-4 h-4 shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado compacto + acciones */}
        <div className="print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Link
                href="/herramientas"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Volver a Herramientas</span>
              </Link>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Cotizador Profesional en PDF
                </h1>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                  <Sparkles className="w-3 h-3" />
                  Gratis · Guardado automático local
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-400 max-w-2xl">
                Llena los campos de tu negocio y tu cliente, revisa la vista previa en vivo y
                descarga el PDF o compártelo por WhatsApp y enlace directo.
              </p>
            </div>
          </div>

          {/* Barra de acciones principales */}
          <div className="mt-6 p-3 sm:p-4 rounded-2xl border border-slate-800/90 bg-slate-900/80 backdrop-blur-xl flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={isDownloading}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all active:scale-95 cursor-pointer"
              >
                {isDownloading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                <span>{isDownloading ? 'Generando PDF...' : 'Descargar PDF'}</span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppShare}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-sm font-semibold shadow-lg shadow-emerald-600/20 transition-all active:scale-95 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar por WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800/70 hover:bg-slate-800 text-slate-200 text-sm font-medium transition-colors cursor-pointer"
              >
                <Link2 className="w-4 h-4 text-cyan-400" />
                <span>Copiar enlace</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800/70 hover:bg-slate-800 text-slate-200 text-sm font-medium transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4 text-slate-400" />
                <span>Imprimir</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSaveToHistory}
                title="Guardar copia en historial local"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-800 bg-slate-950/70 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <Save className="w-3.5 h-3.5 text-blue-400" />
                <span>Guardar</span>
              </button>

              <button
                type="button"
                onClick={() => setHistoryOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-800 bg-slate-950/70 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <History className="w-3.5 h-3.5 text-cyan-400" />
                <span>Historial ({history.length})</span>
              </button>

              <button
                type="button"
                onClick={handleNewQuote}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-800 bg-slate-950/70 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <FilePlus2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Nueva</span>
              </button>

              <button
                type="button"
                onClick={handleResetSample}
                title="Restaurar ejemplo"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-800 bg-slate-950/70 hover:border-slate-700 text-slate-400 hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Ejemplo</span>
              </button>
            </div>
          </div>

          {/* Selector de pestaña en móvil/tablet */}
          <div className="mt-4 lg:hidden grid grid-cols-2 gap-2 p-1 rounded-xl border border-slate-800 bg-slate-900/80">
            <button
              type="button"
              onClick={() => setMobileTab('edit')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                mobileTab === 'edit' ? 'bg-blue-600 text-white shadow' : 'text-slate-400'
              }`}
            >
              <PencilLine className="w-4 h-4" />
              <span>Editar datos</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('preview')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                mobileTab === 'preview' ? 'bg-blue-600 text-white shadow' : 'text-slate-400'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>Vista previa</span>
            </button>
          </div>
        </div>

        {/* Workspace principal: Editor izquierda + Vista previa derecha */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* COLUMNA IZQUIERDA: FORMULARIO */}
          <div
            className={`lg:col-span-6 space-y-6 print:hidden ${
              mobileTab === 'preview' ? 'hidden lg:block' : 'block'
            }`}
          >
            {/* 1. Diseño y datos del documento */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <Palette className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white">Documento y Marca</h2>
                    <p className="text-xs text-slate-400">
                      Número, fechas, moneda, logo y color principal
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>Número de cotización</label>
                  <input
                    type="text"
                    value={quote.number}
                    onChange={(e) => setQuote((p) => ({ ...p, number: e.target.value }))}
                    placeholder="COT-001"
                    className={`${INPUT_CLASS} font-mono`}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Moneda</label>
                  <select
                    value={quote.currency}
                    onChange={(e) =>
                      setQuote((p) => ({ ...p, currency: e.target.value as QuoteCurrency }))
                    }
                    className={INPUT_CLASS}
                  >
                    {(Object.keys(CURRENCY_CONFIG) as QuoteCurrency[]).map((code) => (
                      <option key={code} value={code} className="bg-slate-950">
                        {CURRENCY_CONFIG[code].label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>Asunto / Título de la cotización</label>
                  <input
                    type="text"
                    value={quote.title}
                    onChange={(e) => setQuote((p) => ({ ...p, title: e.target.value }))}
                    placeholder="Ej: Propuesta de diseño web y tienda online"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className={LABEL_CLASS}>Fecha de emisión</label>
                  <input
                    type="date"
                    value={quote.issueDate}
                    onChange={(e) => setQuote((p) => ({ ...p, issueDate: e.target.value }))}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Válida hasta</label>
                  <input
                    type="date"
                    value={quote.validUntil}
                    onChange={(e) => setQuote((p) => ({ ...p, validUntil: e.target.value }))}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              {/* Logo + Color */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800/70">
                <div>
                  <label className={LABEL_CLASS}>Logo de tu empresa (opcional)</label>
                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                  {quote.logoDataUrl ? (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-700/80 bg-slate-950/70 p-2.5">
                      <div className="bg-white rounded-lg px-2.5 py-1.5 flex items-center justify-center max-w-[140px]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={quote.logoDataUrl}
                          alt="Logo cargado"
                          className="max-h-9 object-contain"
                        />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => logoInputRef.current?.click()}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                        >
                          Cambiar
                        </button>
                        <button
                          type="button"
                          onClick={() => setQuote((p) => ({ ...p, logoDataUrl: null }))}
                          aria-label="Eliminar logo"
                          className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => logoInputRef.current?.click()}
                      className="w-full flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-700 hover:border-blue-500/60 bg-slate-950/50 hover:bg-slate-900 px-3.5 py-3 text-xs font-medium text-slate-300 transition-colors cursor-pointer"
                    >
                      <ImagePlus className="w-4 h-4 text-blue-400" />
                      <span>Subir logo (PNG, JPG, WebP)</span>
                    </button>
                  )}
                </div>

                <div>
                  <label className={LABEL_CLASS}>Color de acento</label>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {ACCENT_PRESETS.map((preset) => {
                      const active = quote.accentColor.toLowerCase() === preset.hex.toLowerCase()
                      return (
                        <button
                          key={preset.hex}
                          type="button"
                          title={preset.name}
                          onClick={() => setQuote((p) => ({ ...p, accentColor: preset.hex }))}
                          className={`w-8 h-8 rounded-lg border-2 transition-transform cursor-pointer ${
                            active
                              ? 'border-white scale-110'
                              : 'border-slate-700 hover:scale-105'
                          }`}
                          style={{ backgroundColor: preset.hex }}
                        />
                      )
                    })}
                    <label
                      title="Color personalizado"
                      className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg border border-slate-700 bg-slate-950 text-xs text-slate-300 cursor-pointer"
                    >
                      <input
                        type="color"
                        value={quote.accentColor}
                        onChange={(e) => setQuote((p) => ({ ...p, accentColor: e.target.value }))}
                        className="w-4 h-4 bg-transparent border-0 cursor-pointer"
                      />
                      <span className="font-mono text-[11px]">{quote.accentColor}</span>
                    </label>
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-xs text-slate-400 cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={quote.showBranding}
                  onChange={(e) => setQuote((p) => ({ ...p, showBranding: e.target.checked }))}
                  className="rounded border-slate-700 bg-slate-950 text-blue-600 focus:ring-blue-500"
                />
                <span>Mostrar firma discreta &ldquo;Generado con JuanDRSoft&rdquo; en el pie del PDF</span>
              </label>
            </section>

            {/* 2. Emisor y Cliente */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-6">
              <div>
                <h2 className="text-base font-bold text-white">Tus datos (Emisor)</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Se recuerdan automáticamente para tus próximas cotizaciones
                </p>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="sm:col-span-2">
                    <label className={LABEL_CLASS}>Nombre o razón social</label>
                    <input
                      type="text"
                      value={quote.issuer.name}
                      onChange={(e) => updateIssuer('name', e.target.value)}
                      placeholder="Ej: Estudio Creativo S.A.S."
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>NIT / RUT / Documento</label>
                    <input
                      type="text"
                      value={quote.issuer.taxId}
                      onChange={(e) => updateIssuer('taxId', e.target.value)}
                      placeholder="NIT 900.123.456-7"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Teléfono / WhatsApp</label>
                    <input
                      type="text"
                      value={quote.issuer.phone}
                      onChange={(e) => updateIssuer('phone', e.target.value)}
                      placeholder="+57 300 000 0000"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Correo electrónico</label>
                    <input
                      type="email"
                      value={quote.issuer.email}
                      onChange={(e) => updateIssuer('email', e.target.value)}
                      placeholder="ventas@tuempresa.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Sitio web (opcional)</label>
                    <input
                      type="text"
                      value={quote.issuer.website || ''}
                      onChange={(e) => updateIssuer('website', e.target.value)}
                      placeholder="www.tuempresa.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={LABEL_CLASS}>Ciudad / Dirección</label>
                    <input
                      type="text"
                      value={quote.issuer.address}
                      onChange={(e) => updateIssuer('address', e.target.value)}
                      placeholder="Armenia, Quindío · Colombia"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-800/80">
                <h2 className="text-base font-bold text-white">Datos del cliente</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Si agregas su WhatsApp, el botón &ldquo;Enviar por WhatsApp&rdquo; abrirá el chat directo
                </p>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="sm:col-span-2">
                    <label className={LABEL_CLASS}>Nombre o empresa del cliente</label>
                    <input
                      type="text"
                      value={quote.client.name}
                      onChange={(e) => updateClient('name', e.target.value)}
                      placeholder="Ej: Comercializadora del Café S.A.S."
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>NIT / Cédula (opcional)</label>
                    <input
                      type="text"
                      value={quote.client.taxId}
                      onChange={(e) => updateClient('taxId', e.target.value)}
                      placeholder="NIT / CC"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>WhatsApp / Teléfono del cliente</label>
                    <input
                      type="text"
                      value={quote.client.phone}
                      onChange={(e) => updateClient('phone', e.target.value)}
                      placeholder="+57 310 000 0000"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Correo del cliente</label>
                    <input
                      type="email"
                      value={quote.client.email}
                      onChange={(e) => updateClient('email', e.target.value)}
                      placeholder="cliente@empresa.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Ciudad / Dirección</label>
                    <input
                      type="text"
                      value={quote.client.address}
                      onChange={(e) => updateClient('address', e.target.value)}
                      placeholder="Medellín, Colombia"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Ítems / Productos o Servicios */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-white">Productos o Servicios</h2>
                  <p className="text-xs text-slate-400">
                    Agrega cada concepto con su cantidad y valor unitario
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addItem}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-300 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Agregar ítem</span>
                </button>
              </div>

              <div className="space-y-3.5">
                {quote.items.map((item, idx) => {
                  const lineTotal =
                    Math.max(0, Number(item.quantity) || 0) *
                    Math.max(0, Number(item.unitPrice) || 0)
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-semibold text-slate-400">
                          Ítem #{idx + 1}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => moveItem(idx, -1)}
                            disabled={idx === 0}
                            title="Subir"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveItem(idx, 1)}
                            disabled={idx === quote.items.length - 1}
                            title="Bajar"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => duplicateItem(item)}
                            title="Duplicar ítem"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            title="Eliminar ítem"
                            className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/15 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div>
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => updateItem(item.id, { description: e.target.value })}
                          placeholder="Nombre del producto o servicio"
                          className={INPUT_CLASS}
                        />
                      </div>

                      <div>
                        <textarea
                          rows={2}
                          value={item.details}
                          onChange={(e) => updateItem(item.id, { details: e.target.value })}
                          placeholder="Descripción o alcance opcional (aparece debajo del ítem)"
                          className={`${INPUT_CLASS} resize-y text-xs`}
                        />
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 items-end">
                        <div>
                          <label className={LABEL_CLASS}>Cantidad</label>
                          <input
                            type="number"
                            min={0}
                            step="any"
                            value={item.quantity}
                            onChange={(e) =>
                              updateItem(item.id, {
                                quantity: e.target.value === '' ? 0 : Number(e.target.value)
                              })
                            }
                            className={`${INPUT_CLASS} font-mono`}
                          />
                        </div>
                        <div>
                          <label className={LABEL_CLASS}>Valor unitario ({quote.currency})</label>
                          <input
                            type="number"
                            min={0}
                            step="any"
                            value={item.unitPrice}
                            onChange={(e) =>
                              updateItem(item.id, {
                                unitPrice: e.target.value === '' ? 0 : Number(e.target.value)
                              })
                            }
                            className={`${INPUT_CLASS} font-mono`}
                          />
                        </div>
                        <div className="col-span-2 sm:col-span-1 text-right bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-2.5">
                          <span className="block text-[10px] uppercase tracking-wider text-slate-500">
                            Subtotal ítem
                          </span>
                          <span className="text-sm font-bold text-white font-mono">
                            {formatCurrency(lineTotal, quote.currency)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={addItem}
                className="w-full py-2.5 rounded-xl border border-dashed border-slate-700 hover:border-blue-500/60 text-xs font-semibold text-slate-300 hover:text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 text-blue-400" />
                <span>Añadir otro producto o servicio</span>
              </button>
            </section>

            {/* 4. Impuestos, Descuento y Condiciones */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-5">
              <h2 className="text-base font-bold text-white">Impuestos, Descuento y Condiciones</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>Nombre del impuesto</label>
                  <input
                    type="text"
                    value={quote.taxLabel}
                    onChange={(e) => setQuote((p) => ({ ...p, taxLabel: e.target.value }))}
                    placeholder="IVA"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Porcentaje de impuesto (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step="any"
                    value={quote.taxRate}
                    onChange={(e) =>
                      setQuote((p) => ({
                        ...p,
                        taxRate: e.target.value === '' ? 0 : Number(e.target.value)
                      }))
                    }
                    className={`${INPUT_CLASS} font-mono`}
                  />
                  <div className="mt-2 flex items-center gap-1.5">
                    {TAX_PRESETS.map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setQuote((p) => ({ ...p, taxRate: rate }))}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-colors cursor-pointer ${
                          quote.taxRate === rate
                            ? 'bg-blue-600/25 border-blue-500/60 text-blue-200'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {rate}%
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={LABEL_CLASS}>Tipo de descuento</label>
                  <select
                    value={quote.discountType}
                    onChange={(e) =>
                      setQuote((p) => ({ ...p, discountType: e.target.value as DiscountType }))
                    }
                    className={INPUT_CLASS}
                  >
                    <option value="percent" className="bg-slate-950">
                      Porcentaje (%)
                    </option>
                    <option value="fixed" className="bg-slate-950">
                      Monto fijo ({quote.currency})
                    </option>
                  </select>
                </div>
                <div>
                  <label className={LABEL_CLASS}>
                    Valor del descuento ({quote.discountType === 'percent' ? '%' : quote.currency})
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={quote.discountValue}
                    onChange={(e) =>
                      setQuote((p) => ({
                        ...p,
                        discountValue: e.target.value === '' ? 0 : Number(e.target.value)
                      }))
                    }
                    className={`${INPUT_CLASS} font-mono`}
                  />
                </div>
              </div>

              <div className="space-y-3.5 pt-2 border-t border-slate-800/70">
                <div>
                  <label className={LABEL_CLASS}>Condiciones de pago / Datos bancarios</label>
                  <textarea
                    rows={2}
                    value={quote.paymentTerms}
                    onChange={(e) => setQuote((p) => ({ ...p, paymentTerms: e.target.value }))}
                    placeholder="Ej: 50% de anticipo a cuenta Bancolombia Ahorros #... y 50% contra entrega."
                    className={`${INPUT_CLASS} resize-y`}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Notas y términos adicionales</label>
                  <textarea
                    rows={3}
                    value={quote.notes}
                    onChange={(e) => setQuote((p) => ({ ...p, notes: e.target.value }))}
                    placeholder="Garantía, tiempos de entrega, exclusiones..."
                    className={`${INPUT_CLASS} resize-y`}
                  />
                </div>
              </div>
            </section>
          </div>

          {/* COLUMNA DERECHA: VISTA PREVIA EN VIVO */}
          <div
            className={`lg:col-span-6 lg:sticky lg:top-24 ${
              mobileTab === 'edit' ? 'hidden lg:block' : 'block'
            }`}
          >
            <div className="mb-3 flex items-center justify-between text-xs text-slate-400 print:hidden">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                <FileText className="w-3.5 h-3.5 text-blue-400" />
                Vista previa en tiempo real
              </span>
              <span className="font-mono text-slate-400">
                Total:{' '}
                <strong className="text-white">
                  {formatCurrency(totals.total, quote.currency)}
                </strong>
              </span>
            </div>

            <QuotePreview data={quote} />
          </div>
        </div>

        {/* Sección SEO + FAQ + CTA de captación para JuanDRSoft */}
        <section className="mt-20 space-y-12 print:hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                step: '01',
                title: 'Personaliza con tu marca',
                desc: 'Sube tu logo, elige tu color corporativo y guarda los datos de tu empresa una sola vez en tu navegador.'
              },
              {
                step: '02',
                title: 'Agrega ítems y calcula al instante',
                desc: 'Configura moneda (COP, USD, EUR o MXN), descuentos e IVA con totales exactos en tiempo real.'
              },
              {
                step: '03',
                title: 'Descarga o envía por WhatsApp',
                desc: 'Obtén un PDF limpio listo para enviar o comparte un enlace directo para que tu cliente la revise desde el celular.'
              }
            ].map((item) => (
              <div key={item.step} className="studio-card rounded-2xl p-6">
                <span className="text-xs font-mono font-bold text-blue-400">PASO {item.step}</span>
                <h2 className="mt-2 text-lg font-bold text-white">{item.title}</h2>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Preguntas frecuentes */}
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-white">Preguntas frecuentes</h2>
            <div className="mt-5 divide-y divide-slate-800/80">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={faq.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-white">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-blue-400' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-sm text-slate-400 leading-relaxed pr-6">{faq.a}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* CTA de conversión */}
          <div className="rounded-3xl border border-blue-500/25 bg-gradient-to-br from-slate-900/90 via-[#0C1426] to-blue-950/40 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                Desarrollado por JuanDRSoft
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                ¿Quieres un cotizador propio conectado a tu CRM, inventario o WhatsApp?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Podemos crear la versión empresarial a medida para tu equipo comercial: catálogo de
                productos, aprobaciones con firma digital, reportes de ventas y seguimiento
                automático con IA.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/#cotizar"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all"
              >
                <span>Hablar con JuanDRSoft</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Modal de Historial Local */}
      {historyOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 print:hidden"
          onClick={() => setHistoryOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#0B1120] p-6 shadow-2xl max-h-[80vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white">Historial local de cotizaciones</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Guardado únicamente en este navegador (máx. 12 registros)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 overflow-y-auto space-y-2.5 pr-1 flex-1">
              {history.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-400">
                  Aún no has guardado cotizaciones. Usa el botón{' '}
                  <strong className="text-slate-200">Guardar</strong> para almacenar una copia aquí.
                </div>
              ) : (
                history.map((entry) => {
                  const entryTotals = calculateQuoteTotals(entry.data)
                  return (
                    <div
                      key={entry.id}
                      className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white truncate">
                          {entry.data.number || 'Sin número'} ·{' '}
                          {entry.data.client.name || 'Cliente sin nombre'}
                        </p>
                        <p className="text-xs text-slate-400 truncate mt-0.5">
                          {formatCurrency(entryTotals.total, entry.data.currency)} ·{' '}
                          {new Date(entry.savedAt).toLocaleString('es-CO', {
                            dateStyle: 'short',
                            timeStyle: 'short'
                          })}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleLoadFromHistory(entry)}
                          className="px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/35 border border-blue-500/40 text-blue-300 text-xs font-semibold cursor-pointer"
                        >
                          Cargar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteHistory(entry.id)}
                          aria-label="Eliminar del historial"
                          className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/15 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
