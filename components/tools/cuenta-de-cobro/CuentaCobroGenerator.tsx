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
  History,
  ImagePlus,
  Landmark,
  Loader2,
  MessageCircle,
  Palette,
  PencilLine,
  Plus,
  Printer,
  Receipt,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  X
} from 'lucide-react'
import Link from 'next/link'
import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react'
import {
  COLOMBIA_BANK_PRESETS,
  DEFAULT_TAX_DECLARATION,
  buildWhatsAppCuentaCobroUrl,
  calculateCuentaCobroTotals,
  createDefaultCuentaCobro,
  createEmptyCuentaItem,
  createNewCuentaFromProfile,
  loadCuentaCobroDraft,
  loadCuentaCobroHistory,
  loadCuentaCobroProfile,
  saveCuentaCobroDraft,
  saveCuentaCobroHistory
} from '@/lib/cuenta-cobro'
import {
  ACCENT_PRESETS,
  CURRENCY_CONFIG,
  createItemId,
  formatCurrency,
  processLogoFile
} from '@/lib/quote'
import {
  BankAccountType,
  CuentaCobroData,
  CuentaCobroIssuer,
  CuentaCobroItem,
  QuoteCurrency,
  SavedCuentaCobroEntry
} from '@/types/tools'
import CuentaCobroPreview from './CuentaCobroPreview'
import { downloadCuentaCobroPdf } from './downloadCuentaCobroPdf'
import SignaturePad from './SignaturePad'

const RETENTION_PRESETS = [0, 4, 6, 10, 11]

const ACCOUNT_TYPES: BankAccountType[] = [
  'Ahorros',
  'Corriente',
  'Nequi / Daviplata',
  'Llave Bre-B'
]

const DOCUMENT_TYPES: CuentaCobroIssuer['documentType'][] = ['C.C.', 'C.E.', 'NIT', 'Pasaporte']

const FAQS = [
  {
    q: '¿Quién puede emitir una cuenta de cobro en Colombia?',
    a: 'Las personas naturales que prestan servicios independientes y no están obligadas a facturar electrónicamente (no responsables de IVA según los topes del Art. 437 del Estatuto Tributario) pueden usar la cuenta de cobro para formalizar el pago ante sus clientes o empresas.'
  },
  {
    q: '¿Qué datos obligatorios debe tener una cuenta de cobro para que contabilidad la apruebe?',
    a: 'Normalmente las áreas de tesorería y contabilidad en Colombia solicitan: ciudad y fecha, consecutivo, nombre y NIT del cliente, tu nombre completo y cédula/RUT, el valor en números y en letras, concepto detallado, datos bancarios, firma y la declaración de persona natural no responsable de IVA (además de adjuntar RUT y planilla PILA si corresponde).'
  },
  {
    q: '¿El valor en letras se calcula automáticamente?',
    a: 'Sí. A medida que modificas el monto o los ítems, el generador convierte automáticamente el valor neto a pagar en letras en español (por ejemplo: DOS MILLONES QUINIENTOS MIL PESOS M/CTE.) tanto en la vista previa como en el PDF.'
  },
  {
    q: '¿Se guardan mis datos bancarios y mi firma para no llenarlos cada mes?',
    a: 'Sí, de forma 100% privada en tu propio navegador (localStorage). Ningún dato personal, bancario ni tu firma se envía a servidores externos. Cuando uses el botón "Nueva", conservamos tu perfil, cuenta bancaria y firma e incrementamos el consecutivo automáticamente.'
  }
]

const INPUT_CLASS =
  'w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors'

const LABEL_CLASS = 'block text-xs font-medium text-slate-300 mb-1.5'

export default function CuentaCobroGenerator() {
  const [data, setData] = useState<CuentaCobroData>(() => createDefaultCuentaCobro())
  const [hydrated, setHydrated] = useState(false)
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit')
  const [isDownloading, setIsDownloading] = useState(false)
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [history, setHistory] = useState<SavedCuentaCobroEntry[]>([])
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const logoInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    const draft = loadCuentaCobroDraft()
    if (draft) setData(draft)
    setHistory(loadCuentaCobroHistory())
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    const timer = window.setTimeout(() => {
      saveCuentaCobroDraft(data)
    }, 250)
    return () => window.clearTimeout(timer)
  }, [data, hydrated])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 3500)
    return () => window.clearTimeout(timer)
  }, [toast])

  const totals = useMemo(() => calculateCuentaCobroTotals(data), [data])

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type })
  }

  const handleDownloadPdf = async () => {
    try {
      setIsDownloading(true)
      await downloadCuentaCobroPdf(data)
      showToast('Cuenta de cobro descargada en PDF.')
    } catch {
      showToast('No se pudo generar el PDF. Intenta usar el botón Imprimir.', 'error')
    } finally {
      setIsDownloading(false)
    }
  }

  const handleWhatsAppShare = () => {
    const url = buildWhatsAppCuentaCobroUrl(data, totals)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleLogoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const dataUrl = await processLogoFile(file)
      setData((prev) => ({ ...prev, logoDataUrl: dataUrl }))
      showToast('Logo cargado correctamente.')
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'No se pudo cargar el logo.', 'error')
    } finally {
      e.target.value = ''
    }
  }

  const handleSaveToHistory = () => {
    const entry: SavedCuentaCobroEntry = {
      id: createItemId(),
      savedAt: new Date().toISOString(),
      data
    }
    const updated = [entry, ...history].slice(0, 12)
    setHistory(updated)
    saveCuentaCobroHistory(updated)
    showToast(`Cuenta de cobro ${data.number || 'actual'} guardada en tu historial local.`)
  }

  const handleDeleteHistory = (id: string) => {
    const updated = history.filter((entry) => entry.id !== id)
    setHistory(updated)
    saveCuentaCobroHistory(updated)
  }

  const handleLoadHistory = (entry: SavedCuentaCobroEntry) => {
    setData(entry.data)
    setHistoryOpen(false)
    showToast(`Cuenta de cobro ${entry.data.number} cargada.`)
  }

  const handleNewCuenta = () => {
    const profile = loadCuentaCobroProfile()
    const issuer = profile?.issuer ?? data.issuer
    const bank = profile?.bank ?? data.bank
    const logo = profile?.logoDataUrl ?? data.logoDataUrl
    const signature = profile?.signatureDataUrl ?? data.signatureDataUrl
    setData((prev) => createNewCuentaFromProfile(issuer, bank, logo, signature, prev))
    showToast('Nueva cuenta de cobro lista con tus datos, banco y firma.')
  }

  const handleResetSample = () => {
    setData(createDefaultCuentaCobro())
    showToast('Plantilla de ejemplo restaurada.')
  }

  const updateIssuer = <K extends keyof CuentaCobroIssuer>(
    field: K,
    value: CuentaCobroIssuer[K]
  ) => {
    setData((prev) => {
      const nextIssuer = { ...prev.issuer, [field]: value }
      // Sincroniza titular de cuenta bancaria si aún coincide con el nombre anterior
      const shouldSyncHolder =
        field === 'fullName' &&
        (!prev.bank.accountHolder || prev.bank.accountHolder === prev.issuer.fullName)
      return {
        ...prev,
        issuer: nextIssuer,
        bank: shouldSyncHolder
          ? { ...prev.bank, accountHolder: String(value) }
          : prev.bank
      }
    })
  }

  const updateClient = (field: keyof CuentaCobroData['client'], value: string) => {
    setData((prev) => ({
      ...prev,
      client: { ...prev.client, [field]: value }
    }))
  }

  const updateBank = <K extends keyof CuentaCobroData['bank']>(
    field: K,
    value: CuentaCobroData['bank'][K]
  ) => {
    setData((prev) => ({
      ...prev,
      bank: { ...prev.bank, [field]: value }
    }))
  }

  const updateItem = (id: string, patch: Partial<CuentaCobroItem>) => {
    setData((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, ...patch } : item))
    }))
  }

  const addItem = () => {
    setData((prev) => ({ ...prev, items: [...prev.items, createEmptyCuentaItem()] }))
  }

  const duplicateItem = (item: CuentaCobroItem) => {
    setData((prev) => ({ ...prev, items: [...prev.items, { ...item, id: createItemId() }] }))
  }

  const removeItem = (id: string) => {
    setData((prev) => ({
      ...prev,
      items: prev.items.length > 1 ? prev.items.filter((i) => i.id !== id) : [createEmptyCuentaItem()]
    }))
  }

  const moveItem = (index: number, direction: -1 | 1) => {
    setData((prev) => {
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
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[44rem] h-[20rem] rounded-full bg-cyan-600/15 blur-[130px] print:hidden" />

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
        {/* Encabezado y acciones */}
        <div className="print:hidden">
          <Link
            href="/herramientas"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver a Herramientas</span>
          </Link>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Generador de Cuentas de Cobro en PDF
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
              <Sparkles className="w-3 h-3" />
              Formato Colombia · Valor en letras y firma digital
            </span>
          </div>

          <p className="mt-1.5 text-sm text-slate-400 max-w-2xl">
            Crea cuentas de cobro formales para personas naturales y freelancers en Colombia con
            monto automático en letras, declaración Art. 437 E.T., datos bancarios y firma digital.
          </p>

          {/* Barra de acciones */}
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
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800/70 hover:bg-slate-800 text-slate-200 text-sm font-medium transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4 text-slate-400" />
                <span>Imprimir</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSaveToHistory}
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
                onClick={handleNewCuenta}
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

          {/* Selector de pestaña móvil */}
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

        {/* Workspace principal */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* COLUMNA IZQUIERDA: FORMULARIO */}
          <div
            className={`lg:col-span-6 space-y-6 print:hidden ${
              mobileTab === 'preview' ? 'hidden lg:block' : 'block'
            }`}
          >
            {/* 1. Datos del documento */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Palette className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">Documento y Estilo</h2>
                  <p className="text-xs text-slate-400">
                    Consecutivo, ciudad, fechas, moneda y color principal
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>Consecutivo (N.º)</label>
                  <input
                    type="text"
                    value={data.number}
                    onChange={(e) => setData((p) => ({ ...p, number: e.target.value }))}
                    placeholder="CC-001"
                    className={`${INPUT_CLASS} font-mono`}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Moneda</label>
                  <select
                    value={data.currency}
                    onChange={(e) =>
                      setData((p) => ({ ...p, currency: e.target.value as QuoteCurrency }))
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
                <div>
                  <label className={LABEL_CLASS}>Ciudad de expedición</label>
                  <input
                    type="text"
                    value={data.city}
                    onChange={(e) => setData((p) => ({ ...p, city: e.target.value }))}
                    placeholder="Armenia, Quindío"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Fecha de emisión</label>
                  <input
                    type="date"
                    value={data.issueDate}
                    onChange={(e) => setData((p) => ({ ...p, issueDate: e.target.value }))}
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>Fecha sugerida de pago (opcional)</label>
                  <input
                    type="date"
                    value={data.dueDate}
                    onChange={(e) => setData((p) => ({ ...p, dueDate: e.target.value }))}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              {/* Logo opcional + Color */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-800/70">
                <div>
                  <label className={LABEL_CLASS}>Logo personal o marca (opcional)</label>
                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                  {data.logoDataUrl ? (
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-700/80 bg-slate-950/70 p-2">
                      <div className="bg-white rounded-lg px-2 py-1 flex items-center justify-center max-w-[130px]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={data.logoDataUrl}
                          alt="Logo cargado"
                          className="max-h-8 object-contain"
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
                          onClick={() => setData((p) => ({ ...p, logoDataUrl: null }))}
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
                      className="w-full flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-700 hover:border-blue-500/60 bg-slate-950/50 hover:bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-slate-300 transition-colors cursor-pointer"
                    >
                      <ImagePlus className="w-4 h-4 text-blue-400" />
                      <span>Subir logo (opcional)</span>
                    </button>
                  )}
                </div>

                <div>
                  <label className={LABEL_CLASS}>Color de acento</label>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {ACCENT_PRESETS.map((preset) => {
                      const active = data.accentColor.toLowerCase() === preset.hex.toLowerCase()
                      return (
                        <button
                          key={preset.hex}
                          type="button"
                          title={preset.name}
                          onClick={() => setData((p) => ({ ...p, accentColor: preset.hex }))}
                          className={`w-8 h-8 rounded-lg border-2 transition-transform cursor-pointer ${
                            active
                              ? 'border-white scale-110'
                              : 'border-slate-700 hover:scale-105'
                          }`}
                          style={{ backgroundColor: preset.hex }}
                        />
                      )
                    })}
                    <label className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg border border-slate-700 bg-slate-950 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="color"
                        value={data.accentColor}
                        onChange={(e) => setData((p) => ({ ...p, accentColor: e.target.value }))}
                        className="w-4 h-4 bg-transparent border-0 cursor-pointer"
                      />
                      <span className="font-mono text-[11px]">{data.accentColor}</span>
                    </label>
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-xs text-slate-400 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={data.showBranding}
                  onChange={(e) => setData((p) => ({ ...p, showBranding: e.target.checked }))}
                  className="rounded border-slate-700 bg-slate-950 text-blue-600 focus:ring-blue-500"
                />
                <span>Mostrar firma discreta &ldquo;Generado con JuanDRSoft&rdquo; en el pie del PDF</span>
              </label>
            </section>

            {/* 2. Quien cobra + Quien paga */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-6">
              <div>
                <h2 className="text-base font-bold text-white">Tus datos (Quien cobra)</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Se guardan automáticamente en tu navegador para próximos cobros
                </p>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="sm:col-span-2">
                    <label className={LABEL_CLASS}>Nombre completo</label>
                    <input
                      type="text"
                      value={data.issuer.fullName}
                      onChange={(e) => updateIssuer('fullName', e.target.value)}
                      placeholder="Ej: Juan Diego Ríos Sáenz"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Tipo de documento</label>
                    <select
                      value={data.issuer.documentType}
                      onChange={(e) =>
                        updateIssuer(
                          'documentType',
                          e.target.value as CuentaCobroIssuer['documentType']
                        )
                      }
                      className={INPUT_CLASS}
                    >
                      {DOCUMENT_TYPES.map((dt) => (
                        <option key={dt} value={dt} className="bg-slate-950">
                          {dt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Número de documento</label>
                    <input
                      type="text"
                      value={data.issuer.documentNumber}
                      onChange={(e) => updateIssuer('documentNumber', e.target.value)}
                      placeholder="1.094.000.000"
                      className={`${INPUT_CLASS} font-mono`}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>RUT (opcional)</label>
                    <input
                      type="text"
                      value={data.issuer.rut}
                      onChange={(e) => updateIssuer('rut', e.target.value)}
                      placeholder="RUT 1094000000-1"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Teléfono / WhatsApp</label>
                    <input
                      type="text"
                      value={data.issuer.phone}
                      onChange={(e) => updateIssuer('phone', e.target.value)}
                      placeholder="+57 300 000 0000"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Correo electrónico</label>
                    <input
                      type="email"
                      value={data.issuer.email}
                      onChange={(e) => updateIssuer('email', e.target.value)}
                      placeholder="tunombre@correo.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Dirección</label>
                    <input
                      type="text"
                      value={data.issuer.address}
                      onChange={(e) => updateIssuer('address', e.target.value)}
                      placeholder="Calle 10 # 15-20"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-800/80">
                <h2 className="text-base font-bold text-white">Datos del cliente (Quien paga)</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Empresa o persona a quien le emites la cuenta de cobro
                </p>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="sm:col-span-2">
                    <label className={LABEL_CLASS}>Nombre o razón social</label>
                    <input
                      type="text"
                      value={data.client.name}
                      onChange={(e) => updateClient('name', e.target.value)}
                      placeholder="Ej: Soluciones Tecnológicas S.A.S."
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>NIT / Cédula</label>
                    <input
                      type="text"
                      value={data.client.taxId}
                      onChange={(e) => updateClient('taxId', e.target.value)}
                      placeholder="NIT 901.234.567-8"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Ciudad</label>
                    <input
                      type="text"
                      value={data.client.city}
                      onChange={(e) => updateClient('city', e.target.value)}
                      placeholder="Bogotá D.C."
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>WhatsApp / Teléfono (para envío)</label>
                    <input
                      type="text"
                      value={data.client.phone}
                      onChange={(e) => updateClient('phone', e.target.value)}
                      placeholder="+57 310 000 0000"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Correo de pagos / tesorería</label>
                    <input
                      type="email"
                      value={data.client.email}
                      onChange={(e) => updateClient('email', e.target.value)}
                      placeholder="pagos@cliente.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Conceptos cobrados + Retención opcional */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-white">Concepto del cobro</h2>
                  <p className="text-xs text-slate-400">
                    Detalla los servicios o entregables prestados
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addItem}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-300 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Agregar concepto</span>
                </button>
              </div>

              <div className="space-y-3.5">
                {data.items.map((item, idx) => {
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
                          Concepto #{idx + 1}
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
                            disabled={idx === data.items.length - 1}
                            title="Bajar"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => duplicateItem(item)}
                            title="Duplicar"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            title="Eliminar"
                            className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/15 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => updateItem(item.id, { description: e.target.value })}
                        placeholder="Ej: Honorarios por desarrollo web — Mes de diciembre"
                        className={INPUT_CLASS}
                      />

                      <textarea
                        rows={2}
                        value={item.details}
                        onChange={(e) => updateItem(item.id, { details: e.target.value })}
                        placeholder="Periodo, número de contrato o detalle adicional (opcional)"
                        className={`${INPUT_CLASS} resize-y text-xs`}
                      />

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
                          <label className={LABEL_CLASS}>Valor unitario ({data.currency})</label>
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
                            Subtotal
                          </span>
                          <span className="text-sm font-bold text-white font-mono">
                            {formatCurrency(lineTotal, data.currency)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Retención opcional */}
              <div className="pt-4 border-t border-slate-800/70 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>Deducción / Retención (opcional)</label>
                  <input
                    type="text"
                    value={data.retentionLabel}
                    onChange={(e) => setData((p) => ({ ...p, retentionLabel: e.target.value }))}
                    placeholder="Retención en la fuente"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Porcentaje de retención (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step="any"
                    value={data.retentionRate}
                    onChange={(e) =>
                      setData((p) => ({
                        ...p,
                        retentionRate: e.target.value === '' ? 0 : Number(e.target.value)
                      }))
                    }
                    className={`${INPUT_CLASS} font-mono`}
                  />
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {RETENTION_PRESETS.map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setData((p) => ({ ...p, retentionRate: rate }))}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-colors cursor-pointer ${
                          data.retentionRate === rate
                            ? 'bg-blue-600/25 border-blue-500/60 text-blue-200'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {rate}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 4. Datos bancarios */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Landmark className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">Datos Bancarios para Pago</h2>
                  <p className="text-xs text-slate-400">
                    Cuenta bancaria, Nequi, Daviplata o llave Bre-B
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {COLOMBIA_BANK_PRESETS.map((bank) => {
                  const active = data.bank.bankName.toLowerCase() === bank.toLowerCase()
                  return (
                    <button
                      key={bank}
                      type="button"
                      onClick={() => {
                        updateBank('bankName', bank)
                        if (bank === 'Nequi' || bank === 'Daviplata') {
                          updateBank('accountType', 'Nequi / Daviplata')
                        }
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs border transition-colors cursor-pointer ${
                        active
                          ? 'bg-emerald-600/20 border-emerald-500/50 text-emerald-200'
                          : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {bank}
                    </button>
                  )
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className={LABEL_CLASS}>Banco / Entidad</label>
                  <input
                    type="text"
                    value={data.bank.bankName}
                    onChange={(e) => updateBank('bankName', e.target.value)}
                    placeholder="Bancolombia"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Tipo de cuenta</label>
                  <select
                    value={data.bank.accountType}
                    onChange={(e) => updateBank('accountType', e.target.value as BankAccountType)}
                    className={INPUT_CLASS}
                  >
                    {ACCOUNT_TYPES.map((t) => (
                      <option key={t} value={t} className="bg-slate-950">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={LABEL_CLASS}>Número de cuenta / Celular / Llave</label>
                  <input
                    type="text"
                    value={data.bank.accountNumber}
                    onChange={(e) => updateBank('accountNumber', e.target.value)}
                    placeholder="000-000000-00"
                    className={`${INPUT_CLASS} font-mono`}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Titular de la cuenta</label>
                  <input
                    type="text"
                    value={data.bank.accountHolder}
                    onChange={(e) => updateBank('accountHolder', e.target.value)}
                    placeholder="Nombre del titular"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            </section>

            {/* 5. Firma digital y Declaración tributaria */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-5">
              <div>
                <h2 className="text-base font-bold text-white">Firma Digital y Declaración</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Firma directamente en pantalla o sube una imagen de tu firma
                </p>
              </div>

              <SignaturePad
                value={data.signatureDataUrl}
                onChange={(sig) => setData((p) => ({ ...p, signatureDataUrl: sig }))}
                onError={(msg) => showToast(msg, 'error')}
              />

              <div className="pt-4 border-t border-slate-800/70 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label className="flex items-center gap-2.5 text-sm font-medium text-slate-200 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={data.includeTaxDeclaration}
                      onChange={(e) =>
                        setData((p) => ({ ...p, includeTaxDeclaration: e.target.checked }))
                      }
                      className="rounded border-slate-700 bg-slate-950 text-blue-600 focus:ring-blue-500"
                    />
                    <span>Incluir declaración de persona natural (Art. 437 E.T.)</span>
                  </label>
                  {data.includeTaxDeclaration &&
                    data.taxDeclarationText !== DEFAULT_TAX_DECLARATION && (
                      <button
                        type="button"
                        onClick={() =>
                          setData((p) => ({ ...p, taxDeclarationText: DEFAULT_TAX_DECLARATION }))
                        }
                        className="text-[11px] text-cyan-400 hover:text-cyan-300 cursor-pointer"
                      >
                        Restaurar texto
                      </button>
                    )}
                </div>

                {data.includeTaxDeclaration && (
                  <textarea
                    rows={3}
                    value={data.taxDeclarationText}
                    onChange={(e) =>
                      setData((p) => ({ ...p, taxDeclarationText: e.target.value }))
                    }
                    className={`${INPUT_CLASS} resize-y text-xs`}
                  />
                )}
              </div>

              <div>
                <label className={LABEL_CLASS}>Observaciones adicionales (opcional)</label>
                <textarea
                  rows={2}
                  value={data.notes}
                  onChange={(e) => setData((p) => ({ ...p, notes: e.target.value }))}
                  placeholder="Ej: Adjunto copia de RUT actualizado y soporte de seguridad social PILA."
                  className={`${INPUT_CLASS} resize-y`}
                />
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
                <Receipt className="w-3.5 h-3.5 text-cyan-400" />
                Vista previa en tiempo real
              </span>
              <span className="font-mono text-slate-400">
                Total:{' '}
                <strong className="text-white">
                  {formatCurrency(totals.netTotal, data.currency)}
                </strong>
              </span>
            </div>

            <CuentaCobroPreview data={data} />
          </div>
        </div>

        {/* Sección SEO + FAQ + CTA */}
        <section className="mt-20 space-y-12 print:hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Receipt,
                title: 'Valor en letras automático',
                desc: 'Evita errores manuales: convertimos al instante el total a pagar a letras en formato colombiano (PESOS M/CTE.) o divisas internacionales.'
              },
              {
                icon: ShieldCheck,
                title: 'Lista para contabilidad y tesorería',
                desc: 'Incluye estructura legal "DEBE A", consecutivo, cédula/RUT, declaración Art. 437 E.T., datos bancarios y firma digital en PDF vectorial.'
              },
              {
                icon: Sparkles,
                title: 'Recuerda tu perfil mes a mes',
                desc: 'Tus datos personales, cuenta bancaria y firma se almacenan localmente en tu navegador para generar tus cobros recurrentes en segundos.'
              }
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="studio-card rounded-2xl p-6">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-white">{item.title}</h2>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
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
                          isOpen ? 'rotate-180 text-cyan-400' : ''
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
          <div className="rounded-3xl border border-cyan-500/25 bg-gradient-to-br from-slate-900/90 via-[#0C1426] to-cyan-950/35 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                Automatización financiera · JuanDRSoft
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                ¿Tu empresa gestiona decenas de cuentas de cobro, pagos o recaudos al mes?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Construimos portales de proveedores y sistemas de recaudo a medida con radicación
                digital, validación de RUT/PILA, aprobaciones internas y recordatorios automáticos
                por WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/#cotizar"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all"
              >
                <span>Cotizar solución a medida</span>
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
                <h3 className="text-lg font-bold text-white">Historial local de cuentas de cobro</h3>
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
                  Aún no has guardado cuentas de cobro. Usa el botón{' '}
                  <strong className="text-slate-200">Guardar</strong> para conservar un respaldo
                  local aquí.
                </div>
              ) : (
                history.map((entry) => {
                  const entryTotals = calculateCuentaCobroTotals(entry.data)
                  return (
                    <div
                      key={entry.id}
                      className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white truncate">
                          N.º {entry.data.number || 'S/N'} ·{' '}
                          {entry.data.client.name || 'Cliente sin nombre'}
                        </p>
                        <p className="text-xs text-slate-400 truncate mt-0.5">
                          {formatCurrency(entryTotals.netTotal, entry.data.currency)} ·{' '}
                          {new Date(entry.savedAt).toLocaleString('es-CO', {
                            dateStyle: 'short',
                            timeStyle: 'short'
                          })}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleLoadHistory(entry)}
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
