'use client'

import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bot,
  Calculator,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Download,
  Loader2,
  MessageCircle,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Users
} from 'lucide-react'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { CURRENCY_CONFIG, formatCurrency } from '@/lib/quote'
import {
  ROI_PRESETS,
  buildRoiExecutiveSummaryText,
  buildRoiWhatsAppUrl,
  calculateRoi,
  createRoiStateFromPreset,
  formatPaybackText
} from '@/lib/roi'
import { QuoteCurrency, RoiInputData, RoiPresetId } from '@/types/tools'
import { downloadRoiReportPdf } from './downloadRoiReportPdf'
import RoiTimelineChart from './RoiTimelineChart'

const FAQS = [
  {
    q: '¿Cómo se calcula el ROI de un proyecto de automatización e IA?',
    a: 'Comparamos el ahorro bruto anual (horas manuales liberadas multiplicadas por su costo/hora, más la reducción de costos por errores o reprocesos) frente a la inversión total del primer año (implementación inicial + 12 meses de operación en servidores, APIs o mantenimiento). Así obtienes un ROI conservador y realista.'
  },
  {
    q: '¿Qué significa el Payback o tiempo de recuperación?',
    a: 'Es la cantidad de meses que toma recuperar el 100% de la inversión inicial gracias al ahorro neto mensual que genera la automatización. En proyectos bien enfocados (como flujos de WhatsApp, reportes o CRM) suele estar entre 2 y 6 meses.'
  },
  {
    q: '¿Qué porcentaje de un proceso suele ser automatizable de forma realista?',
    a: 'Rara vez es el 100% porque siempre conviene supervisión humana en casos excepcionales. En la práctica, entre el 65% y el 85% de tareas repetitivas (clasificar mensajes, consolidar Excel, generar cotizaciones, enviar recordatorios, sincronizar sistemas) se automatizan con alta confiabilidad.'
  },
  {
    q: '¿Puedo presentar este resultado a gerencia o socios?',
    a: 'Sí. Con el botón "Descargar Reporte PDF" generas un documento ejecutivo limpio en formato A4 con los KPIs, supuestos financieros y la proyección de flujo acumulado a 12 meses listo para compartir internamente.'
  }
]

const INPUT_CLASS =
  'w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-colors'

const LABEL_CLASS = 'block text-xs font-medium text-slate-300 mb-1.5'

export default function RoiCalculator() {
  const [input, setInput] = useState<RoiInputData>(() =>
    createRoiStateFromPreset('whatsapp-ia', 'COP')
  )
  const [isDownloading, setIsDownloading] = useState(false)
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 3400)
    return () => window.clearTimeout(timer)
  }, [toast])

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type })
  }

  const result = useMemo(() => calculateRoi(input), [input])

  const handleSelectPreset = (presetId: RoiPresetId) => {
    setInput(createRoiStateFromPreset(presetId, input.currency, input.companyName))
  }

  const handleCurrencyChange = (currency: QuoteCurrency) => {
    setInput(createRoiStateFromPreset(input.presetId, currency, input.companyName))
  }

  const updateNumberField = (
    key:
      | 'peopleCount'
      | 'hoursPerPersonPerWeek'
      | 'hourlyCost'
      | 'automationPercentage'
      | 'monthlyErrorCost'
      | 'initialInvestment'
      | 'monthlyOperatingCost',
    raw: string
  ) => {
    const val = raw === '' ? 0 : Math.max(0, Number(raw))
    setInput((prev) => ({ ...prev, [key]: Number.isFinite(val) ? val : 0 }))
  }

  const handleDownloadPdf = async () => {
    try {
      setIsDownloading(true)
      await downloadRoiReportPdf(input)
      showToast('Reporte ejecutivo en PDF descargado correctamente.')
    } catch {
      showToast('No se pudo generar el PDF. Intenta copiar el resumen ejecutivo.', 'error')
    } finally {
      setIsDownloading(false)
    }
  }

  const handleCopySummary = async () => {
    try {
      const text = buildRoiExecutiveSummaryText(input, result)
      await navigator.clipboard.writeText(text)
      showToast('Resumen ejecutivo copiado al portapapeles.')
    } catch {
      showToast('No se pudo copiar automáticamente el resumen.', 'error')
    }
  }

  const handleReset = () => {
    setInput(createRoiStateFromPreset('whatsapp-ia', 'COP'))
    showToast('Escenario restaurado.')
  }

  // Porcentaje visual para comparativa Antes vs. Después (Año 1)
  const annualAutomatedYearOneCost =
    result.annualCurrentCost - result.annualGrossSavings + input.initialInvestment + input.monthlyOperatingCost * 12
  const maxComparisonCost = Math.max(result.annualCurrentCost, annualAutomatedYearOneCost, 1)
  const manualBarPct = Math.min(100, Math.round((result.annualCurrentCost / maxComparisonCost) * 100))
  const automatedBarPct = Math.min(
    100,
    Math.max(4, Math.round((Math.max(0, annualAutomatedYearOneCost) / maxComparisonCost) * 100))
  )

  return (
    <main className="relative min-h-screen bg-[#070B14] pt-24 pb-24">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[44rem] h-[20rem] rounded-full bg-emerald-600/15 blur-[130px]" />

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
                Calculadora de ROI para Automatización e IA
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                <Sparkles className="w-3 h-3" />
                Gratis · Reporte Ejecutivo PDF
              </span>
            </div>
            <p className="mt-1.5 text-sm text-slate-400 max-w-2xl">
              Calcula cuántas horas y dinero puede ahorrar tu empresa al automatizar procesos
              repetitivos con software a medida, flujos de WhatsApp y agentes de IA, y exporta un
              resumen listo para gerencia.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-800 bg-slate-900/80 hover:border-slate-700 text-slate-400 hover:text-white text-xs font-medium transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar simulación</span>
          </button>
        </div>

        {/* Selector de escenarios rápidos */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ROI_PRESETS.map((preset) => {
            const active = input.presetId === preset.id
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-500/15 border-emerald-500/70 shadow-lg shadow-emerald-600/10'
                    : 'bg-slate-900/60 border-slate-800/90 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-sm font-bold ${active ? 'text-white' : 'text-slate-200'}`}>
                    {preset.label}
                  </span>
                  {active && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">{preset.shortDesc}</p>
              </button>
            )
          })}
        </div>

        {/* Workspace principal */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* COLUMNA IZQUIERDA: VARIABLES DEL ESCENARIO */}
          <div className="lg:col-span-6 space-y-6">
            {/* 1. Contexto */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Calculator className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">Contexto del Escenario</h2>
                  <p className="text-xs text-slate-400">
                    Estos datos personalizan tu reporte ejecutivo en PDF
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>Empresa o equipo (opcional)</label>
                  <input
                    type="text"
                    value={input.companyName}
                    onChange={(e) => setInput((p) => ({ ...p, companyName: e.target.value }))}
                    placeholder="Ej: Comercializadora del Eje"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Moneda</label>
                  <select
                    value={input.currency}
                    onChange={(e) => handleCurrencyChange(e.target.value as QuoteCurrency)}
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
                  <label className={LABEL_CLASS}>Proceso a automatizar</label>
                  <input
                    type="text"
                    value={input.processName}
                    onChange={(e) => setInput((p) => ({ ...p, processName: e.target.value }))}
                    placeholder="Ej: Atención por WhatsApp y generación de cotizaciones"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            </section>

            {/* 2. Operación Manual Actual */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">Operación Manual Actual</h2>
                  <p className="text-xs text-slate-400">
                    Cuánto tiempo y dinero consume hoy este proceso sin automatizar
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label className="font-medium text-slate-300">
                      Personas involucradas en la tarea
                    </label>
                    <span className="font-mono font-bold text-white">
                      {input.peopleCount} {input.peopleCount === 1 ? 'persona' : 'personas'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={1}
                      max={30}
                      value={Math.min(30, input.peopleCount)}
                      onChange={(e) => updateNumberField('peopleCount', e.target.value)}
                      className="flex-1 accent-emerald-500 cursor-pointer"
                    />
                    <input
                      type="number"
                      min={1}
                      max={500}
                      value={input.peopleCount}
                      onChange={(e) => updateNumberField('peopleCount', e.target.value)}
                      className={`${INPUT_CLASS} w-24 font-mono text-right`}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label className="font-medium text-slate-300">
                      Horas manuales por persona a la semana
                    </label>
                    <span className="font-mono font-bold text-white">
                      {input.hoursPerPersonPerWeek} h / sem
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={1}
                      max={40}
                      value={Math.min(40, input.hoursPerPersonPerWeek)}
                      onChange={(e) => updateNumberField('hoursPerPersonPerWeek', e.target.value)}
                      className="flex-1 accent-emerald-500 cursor-pointer"
                    />
                    <input
                      type="number"
                      min={0}
                      max={60}
                      step="any"
                      value={input.hoursPerPersonPerWeek}
                      onChange={(e) => updateNumberField('hoursPerPersonPerWeek', e.target.value)}
                      className={`${INPUT_CLASS} w-24 font-mono text-right`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label className={LABEL_CLASS}>
                      Costo promedio por hora ({input.currency})
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="any"
                      value={input.hourlyCost}
                      onChange={(e) => updateNumberField('hourlyCost', e.target.value)}
                      className={`${INPUT_CLASS} font-mono`}
                    />
                    <p className="mt-1 text-[11px] text-slate-500">
                      Equiv. mensual aprox. (192h):{' '}
                      <span className="font-mono text-slate-400">
                        {formatCurrency(input.hourlyCost * 192, input.currency)}
                      </span>
                    </p>
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>
                      Costo mensual por errores o demoras ({input.currency})
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="any"
                      value={input.monthlyErrorCost}
                      onChange={(e) => updateNumberField('monthlyErrorCost', e.target.value)}
                      className={`${INPUT_CLASS} font-mono`}
                    />
                    <p className="mt-1 text-[11px] text-slate-500">
                      Reprocesos, multas o ventas perdidas por tardar en responder
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Automatización e Inversión */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Automatización e Inversión Estimada
                  </h2>
                  <p className="text-xs text-slate-400">
                    Porcentaje automatizable y presupuesto del proyecto
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <label className="font-medium text-slate-300">
                    Porcentaje del proceso automatizable con software / IA
                  </label>
                  <span className="font-mono font-bold text-emerald-300">
                    {input.automationPercentage}%
                  </span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={95}
                  step={5}
                  value={input.automationPercentage}
                  onChange={(e) => updateNumberField('automationPercentage', e.target.value)}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
                <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                  <span>Conservador (40%)</span>
                  <span>Recomendado (70%–80%)</span>
                  <span>Máximo (95%)</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>
                    Inversión inicial de implementación ({input.currency})
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={input.initialInvestment}
                    onChange={(e) => updateNumberField('initialInvestment', e.target.value)}
                    className={`${INPUT_CLASS} font-mono`}
                  />
                  <p className="mt-1 text-[11px] text-slate-500">
                    Diseño, desarrollo, integraciones y puesta en producción
                  </p>
                </div>

                <div>
                  <label className={LABEL_CLASS}>
                    Costo mensual de operación ({input.currency})
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={input.monthlyOperatingCost}
                    onChange={(e) => updateNumberField('monthlyOperatingCost', e.target.value)}
                    className={`${INPUT_CLASS} font-mono`}
                  />
                  <p className="mt-1 text-[11px] text-slate-500">
                    Servidores, APIs de IA / WhatsApp, n8n y mantenimiento
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* COLUMNA DERECHA: DASHBOARD EJECUTIVO EN VIVO */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/80 backdrop-blur-xl p-6 space-y-6">
              {/* Hero KPI */}
              <div
                className={`rounded-2xl border p-5 ${
                  result.yearOneNetBenefit >= 0
                    ? 'border-emerald-500/35 bg-gradient-to-br from-emerald-950/50 via-slate-900/90 to-slate-950'
                    : 'border-rose-500/35 bg-gradient-to-br from-rose-950/40 via-slate-900/90 to-slate-950'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-300">
                    Beneficio neto estimado · Año 1
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold font-mono ${
                      result.yearOneRoiPercent >= 0
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    }`}
                  >
                    <TrendingUp className="w-3.5 h-3.5" />
                    ROI {Math.round(result.yearOneRoiPercent)}%
                  </span>
                </div>

                <p
                  className={`mt-2 text-3xl sm:text-4xl font-extrabold font-mono tracking-tight ${
                    result.yearOneNetBenefit >= 0 ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {formatCurrency(result.yearOneNetBenefit, input.currency)}
                </p>

                <p className="mt-1.5 text-xs text-slate-400">
                  Descontando inversión inicial (
                  {formatCurrency(input.initialInvestment, input.currency)}) y operación mensual.
                </p>
              </div>

              {/* Alerta honesta si el escenario no es rentable */}
              {!result.isProfitable && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                  <span>
                    Con estos parámetros, el costo mensual de operación supera el ahorro mensual
                    estimado. Conviene reducir el costo recurrente o priorizar un proceso con mayor
                    carga manual.
                  </span>
                </div>
              )}

              {/* Grid de 4 KPIs clave */}
              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <span className="text-[11px] uppercase font-mono tracking-wider text-slate-400">
                    Ahorro neto mensual
                  </span>
                  <p className="mt-1.5 text-lg sm:text-xl font-bold text-white font-mono">
                    {formatCurrency(result.monthlyNetSavings, input.currency)}
                  </p>
                  <span className="text-[11px] text-slate-500">
                    Bruto: {formatCurrency(result.monthlyGrossSavings, input.currency)}
                  </span>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <span className="text-[11px] uppercase font-mono tracking-wider text-slate-400">
                    Recuperación (Payback)
                  </span>
                  <p className="mt-1.5 text-lg sm:text-xl font-bold text-cyan-300 font-mono">
                    {formatPaybackText(result.paybackMonths)}
                  </p>
                  <span className="text-[11px] text-slate-500">Punto de equilibrio</span>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <span className="inline-flex items-center gap-1 text-[11px] uppercase font-mono tracking-wider text-slate-400">
                    <Clock className="w-3 h-3 text-blue-400" />
                    Horas liberadas / año
                  </span>
                  <p className="mt-1.5 text-lg sm:text-xl font-bold text-white font-mono">
                    {Math.round(result.annualHoursSaved).toLocaleString('es-CO')} h
                  </p>
                  <span className="text-[11px] text-slate-500">
                    ≈ {Math.round(result.workDaysSavedPerYear)} jornadas de 8 horas
                  </span>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <span className="text-[11px] uppercase font-mono tracking-wider text-slate-400">
                    Beneficio neto a 3 años
                  </span>
                  <p className="mt-1.5 text-lg sm:text-xl font-bold text-emerald-300 font-mono">
                    {formatCurrency(result.threeYearNetBenefit, input.currency)}
                  </p>
                  <span className="text-[11px] text-slate-500">Horizonte acumulado 36 meses</span>
                </div>
              </div>

              {/* Comparativa visual Antes vs Después */}
              <div className="space-y-2.5">
                <span className="text-xs font-semibold text-slate-200">
                  Costo anual: Operación manual vs. Año 1 automatizado
                </span>
                <div className="space-y-2 text-xs">
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>Sin automatizar (Actual)</span>
                      <span className="font-mono text-slate-200">
                        {formatCurrency(result.annualCurrentCost, input.currency)}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-slate-400 transition-all duration-300"
                        style={{ width: `${manualBarPct}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>Con automatización (Año 1 incl. inversión)</span>
                      <span className="font-mono text-emerald-300">
                        {formatCurrency(Math.max(0, annualAutomatedYearOneCost), input.currency)}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                        style={{ width: `${automatedBarPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Gráfico SVG de flujo acumulado a 12 meses */}
              <RoiTimelineChart
                timeline={result.monthlyTimeline}
                currency={input.currency}
                paybackMonths={result.paybackMonths}
              />

              {/* Acciones de exportación y diagnóstico */}
              <div className="space-y-2.5 pt-2 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isDownloading}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all active:scale-[0.99] cursor-pointer"
                >
                  {isDownloading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  <span>
                    {isDownloading
                      ? 'Generando reporte PDF...'
                      : 'Descargar Reporte Ejecutivo en PDF'}
                  </span>
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Copy className="w-4 h-4 text-cyan-400" />
                    <span>Copiar resumen</span>
                  </button>

                  <a
                    href={buildRoiWhatsAppUrl(input, result)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Validar caso por WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sección SEO informativa + FAQ + CTA */}
        <section className="mt-20 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                step: '01',
                title: 'Ahorro real de horas operativas',
                desc: 'Cuantifica el tiempo semanal que tu equipo dedica a tareas repetitivas para reasignarlo a ventas, estrategia y atención de alto valor.'
              },
              {
                step: '02',
                title: 'Incluye costos ocultos y OpEx',
                desc: 'A diferencia de calculadoras optimistas, descontamos tanto la inversión inicial como los costos mensuales de APIs, servidores y soporte.'
              },
              {
                step: '03',
                title: 'Reporte listo para presentar',
                desc: 'Descarga el caso de negocio en PDF con supuestos transparentes y flujo a 12 meses para facilitar la aprobación con gerencia o socios.'
              }
            ].map((item) => (
              <div key={item.step} className="studio-card rounded-2xl p-6">
                <span className="text-xs font-mono font-bold text-emerald-400">
                  CLAVE {item.step}
                </span>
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
                          isOpen ? 'rotate-180 text-emerald-400' : ''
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
          <div className="rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-slate-900/90 via-[#0C1426] to-emerald-950/35 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                Automatización e IA aplicada · JuanDRSoft
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                ¿Quieres convertir esta proyección en resultados reales para tu empresa?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Implementamos flujos con n8n, agentes de WhatsApp con IA, integraciones de CRM/ERP y
                software a la medida con entregas ágiles y métricas claras desde el primer mes.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/#cotizar"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all"
              >
                <span>Agendar diagnóstico</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
