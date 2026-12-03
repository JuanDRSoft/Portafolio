'use client'

import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  BookmarkPlus,
  Check,
  ChevronDown,
  Copy,
  FileText,
  History,
  MessageCircle,
  MinusCircle,
  Percent,
  PlusCircle,
  Receipt,
  RotateCcw,
  Sparkles,
  Trash2
} from 'lucide-react'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import {
  IVA_RATE_PRESETS,
  QUICK_AMOUNTS_COP,
  RETEFUENTE_PRESETS,
  buildIvaSummaryText,
  calculateIva,
  createDefaultIvaInput,
  loadIvaHistory,
  saveIvaHistory
} from '@/lib/iva'
import { CURRENCY_CONFIG, createItemId, formatCurrency } from '@/lib/quote'
import { IvaInputData, QuoteCurrency, SavedIvaEntry } from '@/types/tools'

const FAQS = [
  {
    q: '¿Cómo sacar o quitar el IVA del 19% a un precio en Colombia?',
    a: 'Si un producto o factura ya incluye el IVA del 19%, divide el valor total entre 1,19 para obtener la base gravable (valor sin IVA). Luego resta la base al total para conocer el valor exacto del IVA. Por ejemplo: $1.190.000 ÷ 1,19 = $1.000.000 de base y $190.000 de IVA.'
  },
  {
    q: '¿Cómo sumar el IVA del 19% o del 5% a un valor base?',
    a: 'Multiplica el valor base por 0,19 (para tarifa general) o por 0,05 (tarifa diferencial) para hallar el IVA, y súmalo al valor base. También puedes multiplicar directamente el valor base por 1,19 (o 1,05) para obtener el total con IVA incluido.'
  },
  {
    q: '¿Cuál es la diferencia entre ReteFuente y ReteIVA en Colombia?',
    a: 'La Retención en la fuente (ReteFuente) se calcula sobre la base gravable sin IVA (por ejemplo 2,5% o 3,5% en compras y 4% o 6% en servicios). El ReteIVA se calcula sobre el valor del IVA (generalmente el 15% del IVA cuando el comprador es Gran Contribuyente o entidad estatal).'
  },
  {
    q: '¿Puedo usar esta calculadora para otros países como México, España, Perú o Ecuador?',
    a: 'Sí. Aunque viene lista con las tarifas de Colombia (19% y 5%), incluye accesos rápidos para 16% (México), 21% (España y Argentina), 18% (Perú), 15% (Ecuador), cambio de moneda (COP, USD, EUR, MXN) y porcentaje personalizado.'
  }
]

const INPUT_CLASS =
  'w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors'

const LABEL_CLASS = 'block text-xs font-medium text-slate-300 mb-1.5'

export default function IvaCalculator() {
  const [input, setInput] = useState<IvaInputData>(() => createDefaultIvaInput())
  const [showRetentions, setShowRetentions] = useState(false)
  const [history, setHistory] = useState<SavedIvaEntry[]>([])
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useEffect(() => {
    const id = window.setTimeout(() => {
      setHistory(loadIvaHistory())
    }, 0)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type })
  }

  const result = useMemo(() => calculateIva(input), [input])
  const hasRetentions = result.reteFuenteAmount > 0 || result.reteIvaAmount > 0

  const copyValue = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast(`${label} copiado al portapapeles.`)
    } catch {
      showToast('No se pudo copiar automáticamente.', 'error')
    }
  }

  const handleCopyFullSummary = () => {
    copyValue(buildIvaSummaryText(input, result), 'Desglose completo')
  }

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(buildIvaSummaryText(input, result))
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  const handleSaveCalculation = () => {
    const entry: SavedIvaEntry = {
      id: createItemId(),
      savedAt: new Date().toISOString(),
      input: { ...input },
      result: { ...result }
    }
    const updated = [entry, ...history].slice(0, 10)
    setHistory(updated)
    saveIvaHistory(updated)
    showToast('Cálculo guardado en tu historial reciente.')
  }

  const handleDeleteHistory = (id: string) => {
    const updated = history.filter((item) => item.id !== id)
    setHistory(updated)
    saveIvaHistory(updated)
  }

  const handleLoadHistory = (entry: SavedIvaEntry) => {
    setInput(entry.input)
    if (entry.input.reteFuenteRate > 0 || entry.input.applyReteIva) {
      setShowRetentions(true)
    }
    showToast('Cálculo cargado en la calculadora.')
  }

  const handleToggleMode = () => {
    setInput((prev) => ({
      ...prev,
      mode: prev.mode === 'add' ? 'extract' : 'add'
    }))
  }

  const handleReset = () => {
    setInput(createDefaultIvaInput())
    setShowRetentions(false)
    showToast('Valores reiniciados.')
  }

  const baseSharePct = Math.max(0, Math.min(100, 100 - result.ivaSharePercent))
  const divisorStr = (1 + Math.max(0, input.taxRate) / 100).toFixed(2).replace('.', ',')

  return (
    <main className="relative min-h-screen bg-[#070B14] pt-24 pb-24">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[44rem] h-[20rem] rounded-full bg-cyan-600/15 blur-[130px]" />

      {/* Toast flotante */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-medium shadow-2xl backdrop-blur-xl ${
            toast.type === 'error'
              ? 'bg-red-950/90 border-red-500/40 text-red-100'
              : 'bg-slate-900/95 border-emerald-500/40 text-emerald-100'
          }`}
        >
          <Check className="w-4 h-4 shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="flex flex-wrap items-end justify-between gap-4">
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
                Calculadora de IVA Online (Colombia y LATAM)
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                <Sparkles className="w-3 h-3" />
                IVA 19% / 5% · ReteFuente y ReteIVA
              </span>
            </div>
            <p className="mt-1.5 text-sm text-slate-400 max-w-2xl">
              Suma o extrae el IVA de cualquier monto al instante, calcula la base gravable exacta y
              simula opcionalmente Retención en la fuente y ReteIVA con la fórmula paso a paso.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-800 bg-slate-900/80 hover:border-slate-700 text-slate-400 hover:text-white text-xs font-medium transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar</span>
          </button>
        </div>

        {/* Workspace principal */}
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* COLUMNA IZQUIERDA: ENTRADAS */}
          <div className="lg:col-span-6 space-y-6">
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/65 p-5 sm:p-6 space-y-5">
              {/* Modo: Sumar vs Extraer IVA */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-medium text-slate-300">
                    ¿Qué deseas calcular?
                  </label>
                  <button
                    type="button"
                    onClick={handleToggleMode}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 cursor-pointer"
                  >
                    <ArrowLeftRight className="w-3 h-3" />
                    <span>Invertir operación</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setInput((p) => ({ ...p, mode: 'add' }))}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      input.mode === 'add'
                        ? 'bg-blue-600/20 border-blue-500 text-white shadow-lg shadow-blue-600/15'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <PlusCircle
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        input.mode === 'add' ? 'text-blue-400' : 'text-slate-500'
                      }`}
                    />
                    <div>
                      <span className="block text-sm font-bold">Sumar IVA (+{input.taxRate}%)</span>
                      <span className="block text-[11px] text-slate-400 mt-0.5">
                        Tengo el precio base sin IVA
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setInput((p) => ({ ...p, mode: 'extract' }))}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      input.mode === 'extract'
                        ? 'bg-cyan-600/20 border-cyan-500 text-white shadow-lg shadow-cyan-600/15'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <MinusCircle
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        input.mode === 'extract' ? 'text-cyan-400' : 'text-slate-500'
                      }`}
                    />
                    <div>
                      <span className="block text-sm font-bold">Quitar / Extraer IVA</span>
                      <span className="block text-[11px] text-slate-400 mt-0.5">
                        El precio ya tiene IVA incluido
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Valor y Moneda */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>
                    {input.mode === 'add'
                      ? `Valor base sin IVA (${input.currency})`
                      : `Valor total con IVA incluido (${input.currency})`}
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={input.amount}
                    onChange={(e) =>
                      setInput((p) => ({
                        ...p,
                        amount: e.target.value === '' ? 0 : Math.max(0, Number(e.target.value))
                      }))
                    }
                    className={`${INPUT_CLASS} font-mono text-lg font-bold py-3`}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Moneda</label>
                  <select
                    value={input.currency}
                    onChange={(e) =>
                      setInput((p) => ({ ...p, currency: e.target.value as QuoteCurrency }))
                    }
                    className={`${INPUT_CLASS} py-3`}
                  >
                    {(Object.keys(CURRENCY_CONFIG) as QuoteCurrency[]).map((code) => (
                      <option key={code} value={code} className="bg-slate-950">
                        {code} ({CURRENCY_CONFIG[code].symbol})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Montos rápidos en COP */}
              {input.currency === 'COP' && (
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_AMOUNTS_COP.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setInput((p) => ({ ...p, amount: val }))}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-colors cursor-pointer ${
                        input.amount === val
                          ? 'bg-blue-600/20 border-blue-500/60 text-blue-200'
                          : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {formatCurrency(val, 'COP')}
                    </button>
                  ))}
                </div>
              )}

              {/* Tarifa de IVA */}
              <div className="pt-3 border-t border-slate-800/70 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-medium text-slate-300">
                    Porcentaje de IVA (%)
                  </label>
                  <div className="flex items-center gap-1.5 w-28">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      step="any"
                      value={input.taxRate}
                      onChange={(e) =>
                        setInput((p) => ({
                          ...p,
                          taxRate:
                            e.target.value === ''
                              ? 0
                              : Math.max(0, Math.min(100, Number(e.target.value)))
                        }))
                      }
                      className={`${INPUT_CLASS} py-1.5 text-right font-mono font-bold`}
                    />
                    <span className="text-xs font-mono text-slate-400">%</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {IVA_RATE_PRESETS.map((preset) => {
                    const active = input.taxRate === preset.rate
                    return (
                      <button
                        key={`${preset.rate}-${preset.region}`}
                        type="button"
                        onClick={() => setInput((p) => ({ ...p, taxRate: preset.rate }))}
                        className={`px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-blue-600/20 border-blue-500 text-white'
                            : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span className="block text-sm font-mono font-bold">{preset.label}</span>
                        <span className="block text-[10px] text-slate-400 truncate">
                          {preset.region}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Retenciones opcionales (Colombia) */}
              <div className="pt-3 border-t border-slate-800/70">
                <button
                  type="button"
                  onClick={() => setShowRetentions((prev) => !prev)}
                  className="w-full flex items-center justify-between gap-2 text-left cursor-pointer"
                >
                  <div>
                    <span className="text-sm font-semibold text-white">
                      Retenciones Colombia (ReteFuente y ReteIVA)
                    </span>
                    <span className="block text-xs text-slate-400">
                      Opcional — calcula el neto real a pagar o recibir en facturación empresarial
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                      showRetentions ? 'rotate-180 text-cyan-400' : ''
                    }`}
                  />
                </button>

                {showRetentions && (
                  <div className="mt-4 space-y-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className={LABEL_CLASS}>Concepto de ReteFuente (sobre base)</label>
                        <select
                          value={
                            RETEFUENTE_PRESETS.some((p) => p.rate === input.reteFuenteRate)
                              ? input.reteFuenteRate
                              : 'custom'
                          }
                          onChange={(e) => {
                            if (e.target.value !== 'custom') {
                              setInput((p) => ({ ...p, reteFuenteRate: Number(e.target.value) }))
                            }
                          }}
                          className={INPUT_CLASS}
                        >
                          {RETEFUENTE_PRESETS.map((p) => (
                            <option key={p.rate} value={p.rate} className="bg-slate-950">
                              {p.label}
                            </option>
                          ))}
                          {!RETEFUENTE_PRESETS.some((p) => p.rate === input.reteFuenteRate) && (
                            <option value="custom" className="bg-slate-950">
                              Personalizada ({input.reteFuenteRate}%)
                            </option>
                          )}
                        </select>
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Tasa (%)</label>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          step="any"
                          value={input.reteFuenteRate}
                          onChange={(e) =>
                            setInput((p) => ({
                              ...p,
                              reteFuenteRate:
                                e.target.value === '' ? 0 : Math.max(0, Number(e.target.value))
                            }))
                          }
                          className={`${INPUT_CLASS} font-mono`}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/70">
                      <label className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={input.applyReteIva}
                          onChange={(e) =>
                            setInput((p) => ({ ...p, applyReteIva: e.target.checked }))
                          }
                          className="rounded border-slate-700 bg-slate-950 text-blue-600 focus:ring-blue-500"
                        />
                        <span>Aplicar ReteIVA (% sobre el valor del IVA)</span>
                      </label>

                      {input.applyReteIva && (
                        <div className="flex items-center gap-1.5 w-24">
                          <input
                            type="number"
                            min={0}
                            max={100}
                            step="any"
                            value={input.reteIvaRate}
                            onChange={(e) =>
                              setInput((p) => ({
                                ...p,
                                reteIvaRate:
                                  e.target.value === '' ? 0 : Math.max(0, Number(e.target.value))
                              }))
                            }
                            className={`${INPUT_CLASS} py-1.5 text-right font-mono text-xs`}
                          />
                          <span className="text-xs font-mono text-slate-400">%</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Historial local rápido */}
            {history.length > 0 && (
              <section className="rounded-2xl border border-slate-800/80 bg-slate-900/55 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-white">
                    <History className="w-4 h-4 text-cyan-400" />
                    Cálculos guardados ({history.length})
                  </span>
                </div>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {history.map((entry) => (
                    <div
                      key={entry.id}
                      className="rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 flex items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => handleLoadHistory(entry)}
                        className="text-left min-w-0 flex-1 cursor-pointer"
                      >
                        <p className="text-xs font-bold text-white font-mono truncate">
                          Base: {formatCurrency(entry.result.baseAmount, entry.input.currency)} ·
                          IVA ({entry.input.taxRate}%):{' '}
                          {formatCurrency(entry.result.ivaAmount, entry.input.currency)}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Total: {formatCurrency(entry.result.totalWithIva, entry.input.currency)} (
                          {entry.input.mode === 'add' ? 'Sumar' : 'Extraer'})
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteHistory(entry.id)}
                        aria-label="Eliminar cálculo"
                        className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/15 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* COLUMNA DERECHA: RESULTADOS EN VIVO */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/80 backdrop-blur-xl p-6 space-y-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono uppercase tracking-wider text-slate-400">
                  Resultado instantáneo · IVA {input.taxRate}%
                </span>
                <span className="font-mono text-cyan-300">
                  {input.mode === 'add' ? 'Sumando IVA' : 'Extrayendo IVA'}
                </span>
              </div>

              {/* 3 Tarjetas de resultados (clic para copiar cada cifra) */}
              <div className="space-y-3">
                <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-slate-400">Base gravable (Valor sin IVA)</span>
                    <p className="mt-1 text-2xl font-extrabold font-mono text-white">
                      {formatCurrency(result.baseAmount, input.currency)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      copyValue(formatCurrency(result.baseAmount, input.currency), 'Base gravable')
                    }
                    title="Copiar base gravable"
                    className="p-2.5 rounded-xl border border-slate-800 bg-slate-900 hover:border-slate-700 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/25 p-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-cyan-300 font-medium">
                      Valor del IVA ({input.taxRate}%)
                    </span>
                    <p className="mt-1 text-2xl font-extrabold font-mono text-cyan-300">
                      {formatCurrency(result.ivaAmount, input.currency)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      copyValue(formatCurrency(result.ivaAmount, input.currency), 'Valor del IVA')
                    }
                    title="Copiar valor del IVA"
                    className="p-2.5 rounded-xl border border-cyan-500/30 bg-slate-900/80 hover:bg-slate-800 text-cyan-300 cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <div className="rounded-2xl border border-blue-500/40 bg-gradient-to-br from-blue-950/55 via-slate-900/90 to-slate-950 p-5 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                      Total con IVA incluido
                    </span>
                    <p className="mt-1 text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-tight">
                      {formatCurrency(result.totalWithIva, input.currency)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      copyValue(
                        formatCurrency(result.totalWithIva, input.currency),
                        'Total con IVA'
                      )
                    }
                    title="Copiar total con IVA"
                    className="p-2.5 rounded-xl border border-blue-500/40 bg-blue-600/20 hover:bg-blue-600/35 text-blue-200 cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Desglose de Retenciones si aplica */}
              {hasRetentions && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/25 p-4 space-y-2 text-xs">
                  <p className="font-mono uppercase tracking-wider text-[11px] text-emerald-300 font-bold">
                    Ajuste por retenciones aplicadas
                  </p>
                  {result.reteFuenteAmount > 0 && (
                    <div className="flex justify-between text-slate-300">
                      <span>ReteFuente ({input.reteFuenteRate}% sobre base)</span>
                      <span className="font-mono font-semibold text-rose-300">
                        -{formatCurrency(result.reteFuenteAmount, input.currency)}
                      </span>
                    </div>
                  )}
                  {result.reteIvaAmount > 0 && (
                    <div className="flex justify-between text-slate-300">
                      <span>ReteIVA ({input.reteIvaRate}% sobre IVA)</span>
                      <span className="font-mono font-semibold text-rose-300">
                        -{formatCurrency(result.reteIvaAmount, input.currency)}
                      </span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-emerald-500/25 flex items-center justify-between">
                    <span className="text-sm font-bold text-white">Neto a pagar / recibir</span>
                    <span className="text-xl font-extrabold font-mono text-emerald-300">
                      {formatCurrency(result.netPayable, input.currency)}
                    </span>
                  </div>
                </div>
              )}

              {/* Barra de composición + Fórmula exacta */}
              <div className="space-y-3 pt-1">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>Base ({baseSharePct.toFixed(1)}%)</span>
                    <span className="text-cyan-300">
                      IVA ({result.ivaSharePercent.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden flex">
                    <div
                      className="h-full bg-blue-500 transition-all duration-300"
                      style={{ width: `${baseSharePct}%` }}
                    />
                    <div
                      className="h-full bg-cyan-400 transition-all duration-300"
                      style={{ width: `${result.ivaSharePercent}%` }}
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-xs font-mono text-slate-300">
                  <span className="block text-[10px] uppercase tracking-wider text-slate-500 mb-1">
                    Fórmula aplicada
                  </span>
                  {input.mode === 'add' ? (
                    <p>
                      {formatCurrency(result.baseAmount, input.currency)} × {divisorStr} ={' '}
                      <strong className="text-white">
                        {formatCurrency(result.totalWithIva, input.currency)}
                      </strong>
                    </p>
                  ) : (
                    <p>
                      {formatCurrency(result.totalWithIva, input.currency)} ÷ {divisorStr} ={' '}
                      <strong className="text-white">
                        {formatCurrency(result.baseAmount, input.currency)}
                      </strong>{' '}
                      (base)
                    </p>
                  )}
                </div>
              </div>

              {/* Botones de acción */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleCopyFullSummary}
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copiar desglose</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleSaveCalculation}
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <BookmarkPlus className="w-4 h-4 text-cyan-400" />
                  <span>Guardar</span>
                </button>
              </div>
            </div>

            {/* Enlaces cruzados útiles con las otras herramientas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href="/herramientas/cotizador"
                className="studio-card rounded-2xl p-4 flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">¿Armando una cotización?</p>
                    <p className="text-[11px] text-slate-400 truncate">
                      Ábrela en el Cotizador PDF
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 shrink-0" />
              </Link>

              <Link
                href="/herramientas/cuenta-de-cobro"
                className="studio-card rounded-2xl p-4 flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                    <Receipt className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">¿No cobras IVA?</p>
                    <p className="text-[11px] text-slate-400 truncate">
                      Genera tu Cuenta de Cobro
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0" />
              </Link>
            </div>
          </div>
        </div>

        {/* Sección SEO: Fórmulas de referencia + FAQ + CTA */}
        <section className="mt-20 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: 'Sumar IVA del 19%',
                formula: 'Total = Base × 1,19',
                desc: 'Multiplica el valor neto por 0,19 para hallar el impuesto o por 1,19 para obtener el precio final de venta.'
              },
              {
                title: 'Quitar IVA del 19%',
                formula: 'Base = Total ÷ 1,19',
                desc: 'Cuando un precio ya tiene IVA incluido, divide entre 1,19 para conocer la base gravable real y resta para saber el IVA.'
              },
              {
                title: 'Tarifa diferencial 5%',
                formula: 'Base = Total ÷ 1,05',
                desc: 'Aplica en Colombia a bienes y servicios específicos del Art. 468-1 y 468-3 del Estatuto Tributario.'
              }
            ].map((card) => (
              <div key={card.title} className="studio-card rounded-2xl p-6">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Percent className="w-4 h-4" />
                </div>
                <h2 className="mt-3.5 text-lg font-bold text-white">{card.title}</h2>
                <p className="mt-1.5 inline-block px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300">
                  {card.formula}
                </p>
                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">{card.desc}</p>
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
          <div className="rounded-3xl border border-blue-500/25 bg-gradient-to-br from-slate-900/90 via-[#0C1426] to-cyan-950/35 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                Software Comercial y Facturación · JuanDRSoft
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                ¿Necesitas un sistema de ventas, inventario o facturación a la medida?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Construimos plataformas SaaS, puntos de venta y automatizaciones administrativas con
                cálculo automático de impuestos, reportes financieros e integración con WhatsApp y tu
                contabilidad.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/#cotizar"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all"
              >
                <span>Cotizar mi proyecto</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
