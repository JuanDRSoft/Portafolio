'use client'

import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Barcode,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  FileCode2,
  Layers,
  Loader2,
  Palette,
  Printer,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Tag
} from 'lucide-react'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import {
  BARCODE_COLOR_PRESETS,
  BARCODE_FORMATS,
  DEFAULT_BATCH_TEXT,
  buildBarcodeFilename,
  createDefaultBarcodeConfig,
  evaluateBarcodeContrast,
  generateBarcodeSvg,
  generateRandomSampleForFormat,
  getFormatInfo,
  parseBatchLines,
  renderSvgToPngBlob
} from '@/lib/barcode'
import { BarcodeDesignConfig, BarcodeFormatId } from '@/types/tools'

const FAQS = [
  {
    q: '¿Qué formato de código de barras debo elegir para mis productos?',
    a: 'Para inventario interno, bodegas, e-commerce y etiquetas propias usa Code 128 (acepta letras y números). Si vendes en supermercados o retail en Colombia y LATAM usa EAN-13 (13 dígitos, normalmente iniciando en 770 si están registrados ante GS1 Colombia). Para cajas master usa ITF-14 y para tiendas en EE. UU. o Amazon usa UPC-A.'
  },
  {
    q: '¿El generador calcula automáticamente el dígito de control en EAN-13 y UPC?',
    a: 'Sí. Si ingresas los primeros 12 dígitos en EAN-13 (o 11 en UPC-A, 7 en EAN-8, 13 en ITF-14), calculamos y añadimos automáticamente el dígito verificador exacto según el estándar GS1.'
  },
  {
    q: '¿Sirven estos códigos para impresoras térmicas de etiquetas y lectores láser?',
    a: 'Sí. Al descargar en SVG vectorial o PNG en escala 3x/4x con fondo blanco y barras negras (#000000), el código es 100% compatible con impresoras térmicas (Zebra, Xprinter, SAT), imprenta tradicional y cualquier lector de código de barras láser o cámara móvil.'
  },
  {
    q: '¿Cómo funciona el modo Hoja por Lotes?',
    a: 'Te permite pegar hasta 30 productos (uno por línea usando el formato CODIGO | Nombre | Precio) para generar al instante una hoja de etiquetas lista para imprimir en tamaño A4 o descargar individualmente en SVG.'
  }
]

const INPUT_CLASS =
  'w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors'

const LABEL_CLASS = 'block text-xs font-medium text-slate-300 mb-1.5'

export default function BarcodeGenerator() {
  const [config, setConfig] = useState<BarcodeDesignConfig>(() => createDefaultBarcodeConfig())
  const [mode, setMode] = useState<'single' | 'batch'>('single')
  const [batchText, setBatchText] = useState<string>(DEFAULT_BATCH_TEXT)
  const [isExporting, setIsExporting] = useState<'png' | 'copy' | null>(null)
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

  const formatInfo = useMemo(() => getFormatInfo(config.format), [config.format])

  const singleOutput = useMemo(() => generateBarcodeSvg(config), [config])

  const contrast = useMemo(
    () => evaluateBarcodeContrast(config.lineColor, config.bgColor, config.transparentBg),
    [config.lineColor, config.bgColor, config.transparentBg]
  )

  const batchItems = useMemo(() => {
    if (mode !== 'batch') return []
    return parseBatchLines(batchText).map((item) => ({
      ...item,
      output: generateBarcodeSvg(config, {
        value: item.code,
        productName: item.name,
        productPrice: item.price
      })
    }))
  }, [mode, batchText, config])

  const validBatchCount = batchItems.filter((item) => item.output.result !== null).length

  const handleFormatChange = (nextFormat: BarcodeFormatId) => {
    const info = getFormatInfo(nextFormat)
    setConfig((prev) => {
      // Si el valor actual falla en el nuevo formato, cargamos el ejemplo válido de ese formato
      const check = generateBarcodeSvg({ ...prev, format: nextFormat })
      return {
        ...prev,
        format: nextFormat,
        value: check.result ? prev.value : info.example
      }
    })
  }

  const handleSwitchMode = (nextMode: 'single' | 'batch') => {
    setMode(nextMode)
    if (nextMode === 'batch' && config.format === 'CODE128') {
      // El texto por lotes de ejemplo usa prefijos EAN-13 (770...) que también funcionan perfecto en CODE128 o EAN13
      return
    }
  }

  const handleRandomSample = () => {
    const sample = generateRandomSampleForFormat(config.format)
    setConfig((prev) => ({ ...prev, value: sample }))
  }

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob)
    try {
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.appendChild(link)
      link.click()
      link.remove()
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    }
  }

  const handleDownloadSvg = (svgStr?: string, codeVal?: string) => {
    const targetSvg = svgStr ?? singleOutput.result?.svg
    const targetCode = codeVal ?? singleOutput.result?.encodedText ?? config.value
    if (!targetSvg) return
    const blob = new Blob([targetSvg], { type: 'image/svg+xml;charset=utf-8' })
    triggerDownload(blob, buildBarcodeFilename(config.format, targetCode, 'svg'))
    showToast('Código de barras descargado en formato SVG vectorial.')
  }

  const handleDownloadPng = async () => {
    const res = singleOutput.result
    if (!res) return
    try {
      setIsExporting('png')
      const targetWidth = Math.round(res.viewWidth * config.pngScale)
      const blob = await renderSvgToPngBlob(res.svg, res.viewWidth, res.viewHeight, targetWidth)
      triggerDownload(blob, buildBarcodeFilename(config.format, res.encodedText, 'png'))
      showToast(`Código de barras descargado en PNG HD (${targetWidth} px).`)
    } catch {
      showToast('No se pudo exportar en PNG. Intenta descargar en SVG.', 'error')
    } finally {
      setIsExporting(null)
    }
  }

  const handleCopyPng = async () => {
    const res = singleOutput.result
    if (!res) return
    if (typeof ClipboardItem === 'undefined' || !navigator.clipboard?.write) {
      showToast('Tu navegador no permite copiar imágenes directamente. Usa Descargar PNG.', 'error')
      return
    }
    try {
      setIsExporting('copy')
      const targetWidth = Math.round(res.viewWidth * 3)
      const blob = await renderSvgToPngBlob(res.svg, res.viewWidth, res.viewHeight, targetWidth)
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
      showToast('Imagen PNG copiada al portapapeles.')
    } catch {
      showToast('No se pudo copiar la imagen al portapapeles.', 'error')
    } finally {
      setIsExporting(null)
    }
  }

  const handleReset = () => {
    setConfig(createDefaultBarcodeConfig())
    setBatchText(DEFAULT_BATCH_TEXT)
    showToast('Configuración restaurada.')
  }

  return (
    <main className="relative min-h-screen bg-[#070B14] pt-24 pb-24">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55 print:hidden" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[44rem] h-[20rem] rounded-full bg-blue-600/15 blur-[130px] print:hidden" />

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

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="print:hidden">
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
                  Generador de Códigos de Barras Online
                </h1>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-blue-500/30 bg-blue-500/10 text-blue-300">
                  <Sparkles className="w-3 h-3" />
                  Gratis · Code 128, EAN-13, UPC · SVG y PNG HD
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-400 max-w-2xl">
                Genera códigos de barras nítidos para productos, inventario y logística con cálculo
                automático de dígito de control, etiqueta con precio y generación por lotes lista
                para imprimir.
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

          {/* Selector de modo: Individual vs Por Lotes */}
          <div className="mt-6 inline-flex p-1 rounded-xl border border-slate-800 bg-slate-900/80 gap-1">
            <button
              type="button"
              onClick={() => handleSwitchMode('single')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                mode === 'single'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Barcode className="w-4 h-4" />
              <span>Código Individual</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('batch')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                mode === 'batch'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Hoja por Lotes (Etiquetas)</span>
            </button>
          </div>
        </div>

        {/* WORKSPACE PRINCIPAL */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* COLUMNA IZQUIERDA: CONFIGURACIÓN */}
          <div className="lg:col-span-6 space-y-6 print:hidden">
            {/* 1. Formato y datos */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Barcode className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">Estándar y Contenido</h2>
                  <p className="text-xs text-slate-400">
                    Elige la simbología adecuada para tu lector o canal de venta
                  </p>
                </div>
              </div>

              {/* Botones de formato */}
              <div>
                <label className={LABEL_CLASS}>Tipo de código de barras</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {BARCODE_FORMATS.map((fmt) => {
                    const active = config.format === fmt.id
                    return (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => handleFormatChange(fmt.id)}
                        className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-blue-600/20 border-blue-500 text-white shadow'
                            : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {fmt.label}
                      </button>
                    )
                  })}
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  <strong className="text-slate-200">{formatInfo.shortUse}:</strong>{' '}
                  {formatInfo.ruleHint}
                </p>
              </div>

              {mode === 'single' ? (
                <div className="space-y-4 pt-2 border-t border-slate-800/70">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-medium text-slate-300">
                        Valor del código ({formatInfo.label})
                      </label>
                      <button
                        type="button"
                        onClick={handleRandomSample}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 cursor-pointer"
                      >
                        <Shuffle className="w-3 h-3" />
                        <span>Generar ejemplo</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value={config.value}
                      onChange={(e) => setConfig((p) => ({ ...p, value: e.target.value }))}
                      placeholder={formatInfo.example}
                      className={`${INPUT_CLASS} font-mono text-base`}
                    />
                    {singleOutput.result &&
                      singleOutput.result.encodedText !== config.value.trim().toUpperCase() &&
                      singleOutput.result.encodedText !== config.value.trim() && (
                        <p className="mt-1.5 text-xs text-emerald-300 font-mono">
                          Dígito de control calculado → {singleOutput.result.encodedText}
                        </p>
                      )}
                  </div>

                  {/* Etiqueta opcional de producto */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="sm:col-span-2">
                      <label className={LABEL_CLASS}>
                        <span className="inline-flex items-center gap-1">
                          <Tag className="w-3 h-3 text-slate-400" />
                          Nombre del producto en la etiqueta (opcional)
                        </span>
                      </label>
                      <input
                        type="text"
                        value={config.productName}
                        onChange={(e) => setConfig((p) => ({ ...p, productName: e.target.value }))}
                        placeholder="Ej: Café Especial 500g"
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Precio (opcional)</label>
                      <input
                        type="text"
                        value={config.productPrice}
                        onChange={(e) =>
                          setConfig((p) => ({ ...p, productPrice: e.target.value }))
                        }
                        placeholder="$28.000"
                        className={`${INPUT_CLASS} font-mono`}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 pt-2 border-t border-slate-800/70">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-slate-300">
                      Lista de productos (máx. 30 líneas)
                    </label>
                    <span className="text-[11px] font-mono text-slate-400">
                      {validBatchCount}/{batchItems.length} válidos
                    </span>
                  </div>
                  <textarea
                    rows={7}
                    value={batchText}
                    onChange={(e) => setBatchText(e.target.value)}
                    placeholder="CODIGO | Nombre del producto | Precio"
                    className={`${INPUT_CLASS} font-mono text-xs resize-y leading-relaxed`}
                  />
                  <p className="text-[11px] text-slate-500">
                    Escribe un código por línea. Opcionalmente separa con <code className="text-slate-300">|</code> el nombre y el precio:{' '}
                    <code className="text-slate-300">SKU-001 | Producto | $25.000</code>
                  </p>
                </div>
              )}
            </section>

            {/* 2. Dimensiones y Estilo */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">Dimensiones y Diseño</h2>
                  <p className="text-xs text-slate-400">
                    Ajusta grosor, altura, colores y resolución para impresión
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Grosor de barra</span>
                    <span className="font-mono text-slate-400">{config.barWidth} px</span>
                  </div>
                  <input
                    type="range"
                    min={1.5}
                    max={4}
                    step={0.5}
                    value={config.barWidth}
                    onChange={(e) => setConfig((p) => ({ ...p, barWidth: Number(e.target.value) }))}
                    className="w-full accent-blue-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Altura de barras</span>
                    <span className="font-mono text-slate-400">{config.barHeight} px</span>
                  </div>
                  <input
                    type="range"
                    min={44}
                    max={140}
                    step={4}
                    value={config.barHeight}
                    onChange={(e) =>
                      setConfig((p) => ({ ...p, barHeight: Number(e.target.value) }))
                    }
                    className="w-full accent-blue-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Margen (Quiet Zone)</span>
                    <span className="font-mono text-slate-400">{config.margin} px</span>
                  </div>
                  <input
                    type="range"
                    min={8}
                    max={36}
                    step={2}
                    value={config.margin}
                    onChange={(e) => setConfig((p) => ({ ...p, margin: Number(e.target.value) }))}
                    className="w-full accent-blue-500 cursor-pointer"
                  />
                </div>

                <div>
                  <label className={LABEL_CLASS}>Escala de exportación PNG</label>
                  <select
                    value={config.pngScale}
                    onChange={(e) =>
                      setConfig((p) => ({ ...p, pngScale: Number(e.target.value) as 2 | 3 | 4 }))
                    }
                    className={INPUT_CLASS}
                  >
                    <option value={2} className="bg-slate-950">
                      2× (Web / Pantalla)
                    </option>
                    <option value={3} className="bg-slate-950">
                      3× (HD / Etiquetas térmicas)
                    </option>
                    <option value={4} className="bg-slate-950">
                      4× (Ultra HD / Imprenta)
                    </option>
                  </select>
                </div>
              </div>

              {/* Colores */}
              <div className="pt-4 border-t border-slate-800/70 space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                  <Palette className="w-3.5 h-3.5 text-blue-400" />
                  <span>Colores de etiqueta</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {BARCODE_COLOR_PRESETS.map((preset) => {
                    const active =
                      config.lineColor.toLowerCase() === preset.line.toLowerCase() &&
                      config.bgColor.toLowerCase() === preset.bg.toLowerCase()
                    return (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() =>
                          setConfig((p) => ({
                            ...p,
                            lineColor: preset.line,
                            bgColor: preset.bg
                          }))
                        }
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer ${
                          active
                            ? 'border-blue-500 bg-blue-500/15 text-white'
                            : 'border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-white/25"
                          style={{ backgroundColor: preset.line }}
                        />
                        <span>{preset.name}</span>
                      </button>
                    )
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label className="flex items-center justify-between gap-2 rounded-xl border border-slate-700/80 bg-slate-950/80 px-3 py-2 cursor-pointer">
                    <span className="text-xs text-slate-400">Barras</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={config.lineColor}
                        onChange={(e) => setConfig((p) => ({ ...p, lineColor: e.target.value }))}
                        className="w-5 h-5 bg-transparent border-0 cursor-pointer"
                      />
                      <span className="text-xs font-mono text-white">
                        {config.lineColor.toUpperCase()}
                      </span>
                    </div>
                  </label>

                  <label
                    className={`flex items-center justify-between gap-2 rounded-xl border border-slate-700/80 bg-slate-950/80 px-3 py-2 cursor-pointer ${
                      config.transparentBg ? 'opacity-50' : ''
                    }`}
                  >
                    <span className="text-xs text-slate-400">Fondo</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        disabled={config.transparentBg}
                        value={config.bgColor}
                        onChange={(e) => setConfig((p) => ({ ...p, bgColor: e.target.value }))}
                        className="w-5 h-5 bg-transparent border-0 cursor-pointer"
                      />
                      <span className="text-xs font-mono text-white">
                        {config.transparentBg ? 'TRANSPARENTE' : config.bgColor.toUpperCase()}
                      </span>
                    </div>
                  </label>
                </div>

                <div className="flex flex-wrap gap-5 pt-1">
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={config.displayValue}
                      onChange={(e) =>
                        setConfig((p) => ({ ...p, displayValue: e.target.checked }))
                      }
                      className="rounded border-slate-700 bg-slate-950 text-blue-600 focus:ring-blue-500"
                    />
                    <span>Mostrar código legible debajo</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={config.transparentBg}
                      onChange={(e) =>
                        setConfig((p) => ({ ...p, transparentBg: e.target.checked }))
                      }
                      className="rounded border-slate-700 bg-slate-950 text-blue-600 focus:ring-blue-500"
                    />
                    <span>Fondo transparente</span>
                  </label>
                </div>
              </div>
            </section>
          </div>

          {/* COLUMNA DERECHA: VISTA PREVIA Y DESCARGA */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            {mode === 'single' ? (
              <div className="rounded-2xl border border-slate-800/90 bg-slate-900/75 backdrop-blur-xl p-6 space-y-5">
                <div className="flex items-center justify-between text-xs print:hidden">
                  <span className="font-mono uppercase tracking-wider text-slate-400">
                    Vista previa en vivo · {formatInfo.label}
                  </span>
                  {singleOutput.result && (
                    <span className="font-mono text-slate-400">
                      {singleOutput.result.viewWidth}×{singleOutput.result.viewHeight} px base
                    </span>
                  )}
                </div>

                {/* Lienzo del código de barras */}
                <div
                  id="document-print-sheet"
                  className="rounded-2xl border border-slate-800 p-6 flex items-center justify-center min-h-[240px]"
                  style={
                    config.transparentBg
                      ? {
                          backgroundImage:
                            'linear-gradient(45deg, #1e293b 25%, transparent 25%), linear-gradient(-45deg, #1e293b 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1e293b 75%), linear-gradient(-45deg, transparent 75%, #1e293b 75%)',
                          backgroundSize: '20px 20px',
                          backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
                          backgroundColor: '#0f172a'
                        }
                      : { backgroundColor: '#0B1120' }
                  }
                >
                  {singleOutput.result ? (
                    <div
                      className="max-w-full rounded-xl overflow-hidden shadow-2xl shadow-black/40 [&>svg]:max-w-full [&>svg]:h-auto [&>svg]:block"
                      dangerouslySetInnerHTML={{ __html: singleOutput.result.svg }}
                    />
                  ) : (
                    <div className="text-center max-w-sm space-y-2 py-6">
                      <AlertTriangle className="w-8 h-8 text-amber-400 mx-auto" />
                      <p className="text-sm font-semibold text-amber-200">
                        Código no compatible con {formatInfo.label}
                      </p>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {singleOutput.error}
                      </p>
                    </div>
                  )}
                </div>

                {/* Validación de contraste */}
                {singleOutput.result && (
                  <div
                    className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs print:hidden ${
                      contrast.isLowContrast || contrast.isInverted
                        ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                        : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                    }`}
                  >
                    {contrast.isLowContrast || contrast.isInverted ? (
                      <>
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                        <span>
                          Los lectores láser requieren barras oscuras sobre fondo claro de alto
                          contraste. Recomendamos negro (#000000) sobre blanco (#FFFFFF).
                        </span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                        <span>
                          Contraste óptimo ({contrast.ratio.toFixed(1)}:1). Código{' '}
                          <strong className="font-mono text-white">
                            {singleOutput.result.encodedText}
                          </strong>{' '}
                          listo para escanear.
                        </span>
                      </>
                    )}
                  </div>
                )}

                {/* Botones de exportación */}
                <div className="space-y-2.5 print:hidden">
                  <button
                    type="button"
                    disabled={!singleOutput.result || isExporting !== null}
                    onClick={handleDownloadPng}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
                  >
                    {isExporting === 'png' ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Download className="w-4 h-4" />
                    )}
                    <span>Descargar PNG HD ({config.pngScale}×)</span>
                  </button>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      disabled={!singleOutput.result}
                      onClick={() => handleDownloadSvg()}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 disabled:opacity-50 text-slate-100 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <FileCode2 className="w-4 h-4 text-cyan-400" />
                      <span>SVG</span>
                    </button>

                    <button
                      type="button"
                      disabled={!singleOutput.result || isExporting !== null}
                      onClick={handleCopyPng}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 disabled:opacity-50 text-slate-100 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {isExporting === 'copy' ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Copy className="w-4 h-4 text-violet-400" />
                      )}
                      <span>Copiar</span>
                    </button>

                    <button
                      type="button"
                      disabled={!singleOutput.result}
                      onClick={() => window.print()}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 disabled:opacity-50 text-slate-100 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Printer className="w-4 h-4 text-slate-300" />
                      <span>Imprimir</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* MODO HOJA POR LOTES */
              <div className="rounded-2xl border border-slate-800/90 bg-slate-900/75 backdrop-blur-xl p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Hoja de etiquetas ({validBatchCount} listas)
                    </span>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Usa Imprimir para sacar la hoja completa en tamaño A4 o guardarla como PDF
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={validBatchCount === 0}
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/25 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Imprimir / Guardar PDF</span>
                  </button>
                </div>

                <div
                  id="document-print-sheet"
                  className="bg-white rounded-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[620px] overflow-y-auto print:max-h-none print:overflow-visible print:grid-cols-2 print:gap-3 print:p-0"
                >
                  {batchItems.length === 0 ? (
                    <div className="col-span-full py-12 text-center text-sm text-slate-400">
                      Escribe al menos una línea en la lista de la izquierda para generar etiquetas.
                    </div>
                  ) : (
                    batchItems.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-dashed border-slate-300 p-3 flex flex-col items-center justify-between gap-2 bg-white break-inside-avoid"
                      >
                        {item.output.result ? (
                          <>
                            <div
                              className="w-full flex justify-center [&>svg]:max-w-full [&>svg]:h-auto"
                              dangerouslySetInnerHTML={{ __html: item.output.result.svg }}
                            />
                            <button
                              type="button"
                              onClick={() =>
                                handleDownloadSvg(
                                  item.output.result?.svg,
                                  item.output.result?.encodedText
                                )
                              }
                              className="print:hidden text-[11px] font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                            >
                              Descargar SVG
                            </button>
                          </>
                        ) : (
                          <div className="py-4 text-center text-xs text-red-600">
                            <p className="font-mono font-bold">{item.code}</p>
                            <p className="mt-1 text-[11px]">{item.output.error}</p>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sección SEO + FAQ + CTA */}
        <section className="mt-20 space-y-12 print:hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: ShieldCheck,
                title: 'Precisión GS1 y dígito de control',
                desc: 'Validación instantánea y cálculo automático del dígito verificador en EAN-13, EAN-8, UPC-A e ITF-14 para evitar rechazos en caja o bodega.'
              },
              {
                icon: FileCode2,
                title: 'SVG vectorial y PNG hasta 4×',
                desc: 'Exporta barras ultra nítidas sin difuminado para impresoras térmicas de etiquetas, empaques impresos y sistemas POS.'
              },
              {
                icon: Layers,
                title: 'Etiquetas con precio y por lotes',
                desc: 'Incluye el nombre y precio del producto directamente en el arte o genera hasta 30 etiquetas simultáneas listas para imprimir en A4.'
              }
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="studio-card rounded-2xl p-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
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
                Software de Inventario y Logística · JuanDRSoft
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                ¿Necesitas control de inventario, POS o trazabilidad con lector de barras?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Desarrollamos plataformas web y apps móviles para gestión de bodegas, lectura de
                códigos de barras desde celular o pistola láser, impresión automática de etiquetas y
                sincronización con tu ERP o tienda online.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/#cotizar"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all"
              >
                <span>Cotizar sistema a medida</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
