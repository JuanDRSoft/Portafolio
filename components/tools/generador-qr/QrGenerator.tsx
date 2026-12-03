'use client'

import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  FileCode2,
  Globe,
  History,
  ImagePlus,
  Loader2,
  Mail,
  MessageCircle,
  Palette,
  QrCode,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  Type,
  UserSquare2,
  Wifi,
  X
} from 'lucide-react'
import Link from 'next/link'
import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react'
import {
  DEFAULT_FRAME_LABELS,
  QR_COLOR_PRESETS,
  buildQrFilename,
  buildQrPayload,
  createDefaultQrState,
  evaluateQrContrast,
  generateQrSvg,
  getQrShortLabel,
  loadQrHistory,
  processQrLogoFile,
  renderSvgToPngBlob,
  saveQrHistory
} from '@/lib/qr'
import {
  QrErrorCorrectionLevel,
  QrExportSize,
  QrMode,
  QrModuleStyle,
  QrPayloadFields,
  QrState,
  SavedQrEntry
} from '@/types/tools'

const QR_MODES: { id: QrMode; label: string; icon: typeof Globe; hint: string }[] = [
  { id: 'url', label: 'Enlace / Web', icon: Globe, hint: 'Sitio web, menú, catálogo o redes' },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    icon: MessageCircle,
    hint: 'Chat directo con mensaje prellenado'
  },
  { id: 'wifi', label: 'Wi-Fi', icon: Wifi, hint: 'Conexión automática sin dictar clave' },
  { id: 'vcard', label: 'Contacto', icon: UserSquare2, hint: 'Guarda tu tarjeta en el celular' },
  { id: 'email', label: 'Correo', icon: Mail, hint: 'Abre email con asunto listo' },
  { id: 'text', label: 'Texto', icon: Type, hint: 'Nota, cupón o texto libre' }
]

const MODULE_STYLES: { id: QrModuleStyle; label: string }[] = [
  { id: 'square', label: 'Clásico' },
  { id: 'rounded', label: 'Redondeado' },
  { id: 'dots', label: 'Puntos' }
]

const EXPORT_SIZES: { value: QrExportSize; label: string }[] = [
  { value: 512, label: '512 px (Web)' },
  { value: 1024, label: '1024 px (HD)' },
  { value: 2048, label: '2048 px (Impresión)' }
]

const ERROR_LEVELS: { value: QrErrorCorrectionLevel; label: string }[] = [
  { value: 'L', label: 'L (7%)' },
  { value: 'M', label: 'M (15%)' },
  { value: 'Q', label: 'Q (25%)' },
  { value: 'H', label: 'H (30%)' }
]

const FAQS = [
  {
    q: '¿Los códigos QR generados aquí caducan o tienen límite de escaneos?',
    a: 'No. Son códigos QR estáticos directos: la información (tu enlace, WhatsApp, Wi-Fi o contacto) se codifica directamente en el patrón del QR sin intermediarios ni redirecciones de terceros. Funcionan para siempre y con escaneos ilimitados.'
  },
  {
    q: '¿Cuál es la diferencia entre descargar en SVG y PNG HD?',
    a: 'El formato SVG es 100% vectorial: puedes ampliarlo al tamaño de una valla, pendón o carta impresa sin perder nitidez ni pixelarse, y abrirlo en Illustrator, Figma o CorelDRAW. El formato PNG HD (hasta 2048 px) es ideal para compartir en redes, WhatsApp, presentaciones o documentos.'
  },
  {
    q: '¿Si agrego el logo de mi empresa el QR seguirá funcionando bien?',
    a: 'Sí. Al subir un logo, nuestra herramienta activa automáticamente el nivel máximo de corrección de errores (Nivel H — 30%) y reserva un margen limpio detrás del icono para que las cámaras de iOS y Android lo lean al instante. Te recomendamos probarlo siempre con tu celular antes de imprimir en masa.'
  },
  {
    q: '¿Puedo tener códigos QR dinámicos con estadísticas o conectados a mi sistema?',
    a: 'Sí. En JuanDRSoft construimos sistemas a medida con QR dinámicos editables, analítica de escaneos, menús interactivos, control de asistencia/tickets y trazabilidad de inventario integrada a tu negocio.'
  }
]

const INPUT_CLASS =
  'w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors'

const LABEL_CLASS = 'block text-xs font-medium text-slate-300 mb-1.5'

export default function QrGenerator() {
  const [state, setState] = useState<QrState>(() => createDefaultQrState())
  const [history, setHistory] = useState<SavedQrEntry[]>([])
  const [historyOpen, setHistoryOpen] = useState(false)
  const [isExporting, setIsExporting] = useState<'png' | 'copy' | null>(null)
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const logoInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    setHistory(loadQrHistory())
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 3400)
    return () => window.clearTimeout(timer)
  }, [toast])

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type })
  }

  const payload = useMemo(() => buildQrPayload(state.mode, state.fields), [state.mode, state.fields])

  const generated = useMemo(() => {
    if (!payload) return null
    try {
      return generateQrSvg(payload, state.design)
    } catch {
      return null
    }
  }, [payload, state.design])

  const contrast = useMemo(
    () =>
      evaluateQrContrast(
        state.design.fgColor,
        state.design.bgColor,
        state.design.transparentBg
      ),
    [state.design.fgColor, state.design.bgColor, state.design.transparentBg]
  )

  const handleModeChange = (mode: QrMode) => {
    setState((prev) => {
      const prevDefaultLabel = DEFAULT_FRAME_LABELS[prev.mode]
      const shouldUpdateFrame =
        !prev.design.frameText.trim() || prev.design.frameText === prevDefaultLabel
      return {
        ...prev,
        mode,
        design: {
          ...prev.design,
          frameText: shouldUpdateFrame ? DEFAULT_FRAME_LABELS[mode] : prev.design.frameText
        }
      }
    })
  }

  const updateField = <K extends keyof QrPayloadFields>(key: K, value: QrPayloadFields[K]) => {
    setState((prev) => ({
      ...prev,
      fields: { ...prev.fields, [key]: value }
    }))
  }

  const updateDesign = <K extends keyof QrState['design']>(
    key: K,
    value: QrState['design'][K]
  ) => {
    setState((prev) => ({
      ...prev,
      design: { ...prev.design, [key]: value }
    }))
  }

  const handleLogoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const dataUrl = await processQrLogoFile(file)
      setState((prev) => ({
        ...prev,
        design: { ...prev.design, logoDataUrl: dataUrl, errorCorrection: 'H' }
      }))
      showToast('Logo agregado. Nivel de corrección ajustado a H (30%).')
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'No se pudo cargar el logo.', 'error')
    } finally {
      e.target.value = ''
    }
  }

  const handleDownloadSvg = () => {
    if (!generated) return
    const blob = new Blob([generated.svg], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    try {
      const link = document.createElement('a')
      link.href = url
      link.download = buildQrFilename(state, 'svg')
      document.body.appendChild(link)
      link.click()
      link.remove()
      showToast('Código QR descargado en formato SVG vectorial.')
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    }
  }

  const handleDownloadPng = async () => {
    if (!generated) return
    try {
      setIsExporting('png')
      const blob = await renderSvgToPngBlob(
        generated.svg,
        generated.viewWidth,
        generated.viewHeight,
        state.design.exportSize
      )
      const url = URL.createObjectURL(blob)
      try {
        const link = document.createElement('a')
        link.href = url
        link.download = buildQrFilename(state, 'png')
        document.body.appendChild(link)
        link.click()
        link.remove()
        showToast(`Código QR descargado en PNG HD (${state.design.exportSize} px).`)
      } finally {
        setTimeout(() => URL.revokeObjectURL(url), 1000)
      }
    } catch {
      showToast('No se pudo exportar la imagen PNG. Intenta descargar en SVG.', 'error')
    } finally {
      setIsExporting(null)
    }
  }

  const handleCopyPng = async () => {
    if (!generated) return
    if (typeof ClipboardItem === 'undefined' || !navigator.clipboard?.write) {
      showToast('Tu navegador no permite copiar imágenes directamente. Usa Descargar PNG.', 'error')
      return
    }
    try {
      setIsExporting('copy')
      const blob = await renderSvgToPngBlob(
        generated.svg,
        generated.viewWidth,
        generated.viewHeight,
        1024
      )
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
      showToast('Imagen PNG copiada al portapapeles. Ya puedes pegarla donde quieras.')
    } catch {
      showToast('No se pudo copiar la imagen al portapapeles.', 'error')
    } finally {
      setIsExporting(null)
    }
  }

  const handleSaveToHistory = () => {
    if (!payload) {
      showToast('Completa el contenido del QR antes de guardarlo.', 'error')
      return
    }
    const id =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `qr_${Date.now()}`
    const entry: SavedQrEntry = {
      id,
      label: getQrShortLabel(state),
      savedAt: new Date().toISOString(),
      state
    }
    const updated = [entry, ...history].slice(0, 10)
    setHistory(updated)
    saveQrHistory(updated)
    showToast('QR guardado en tu historial local.')
  }

  const handleDeleteHistory = (id: string) => {
    const updated = history.filter((item) => item.id !== id)
    setHistory(updated)
    saveQrHistory(updated)
  }

  const handleLoadHistory = (entry: SavedQrEntry) => {
    setState(entry.state)
    setHistoryOpen(false)
    showToast(`Configuración "${entry.label}" cargada.`)
  }

  const handleReset = () => {
    setState(createDefaultQrState())
    showToast('Valores restaurados.')
  }

  return (
    <main className="relative min-h-screen bg-[#070B14] pt-24 pb-24">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[44rem] h-[20rem] rounded-full bg-violet-600/15 blur-[130px]" />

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
                Generador de Códigos QR de Marca
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                <Sparkles className="w-3 h-3" />
                Gratis · Sin vencimiento · SVG y PNG HD
              </span>
            </div>
            <p className="mt-1.5 text-sm text-slate-400 max-w-2xl">
              Crea códigos QR estáticos directos para enlaces, WhatsApp, Wi-Fi o tarjetas de
              contacto con los colores y logo de tu marca, sin marcas de agua ni intermediarios.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSaveToHistory}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-800 bg-slate-900/80 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5 text-blue-400" />
              <span>Guardar</span>
            </button>
            <button
              type="button"
              onClick={() => setHistoryOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-800 bg-slate-900/80 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
            >
              <History className="w-3.5 h-3.5 text-cyan-400" />
              <span>Historial ({history.length})</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              title="Restaurar ejemplo"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-800 bg-slate-900/80 hover:border-slate-700 text-slate-400 hover:text-white text-xs font-medium transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reiniciar</span>
            </button>
          </div>
        </div>

        {/* Selector de tipo de QR */}
        <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {QR_MODES.map((m) => {
            const Icon = m.icon
            const active = state.mode === m.id
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleModeChange(m.id)}
                className={`flex items-center gap-2.5 px-3.5 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600/20 border-blue-500 text-white shadow-lg shadow-blue-600/15'
                    : 'bg-slate-900/60 border-slate-800/90 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-blue-400' : 'text-slate-400'}`} />
                <span className="text-xs sm:text-sm font-semibold truncate">{m.label}</span>
              </button>
            )
          })}
        </div>

        {/* Workspace principal */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* COLUMNA IZQUIERDA: CONTENIDO + DISEÑO */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Contenido del QR */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <QrCode className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Contenido del QR · {QR_MODES.find((m) => m.id === state.mode)?.label}
                  </h2>
                  <p className="text-xs text-slate-400">
                    {QR_MODES.find((m) => m.id === state.mode)?.hint}
                  </p>
                </div>
              </div>

              {state.mode === 'url' && (
                <div>
                  <label className={LABEL_CLASS}>Dirección web (URL)</label>
                  <input
                    type="url"
                    value={state.fields.url}
                    onChange={(e) => updateField('url', e.target.value)}
                    placeholder="https://tuempresa.com/catalogo"
                    className={INPUT_CLASS}
                  />
                  <p className="mt-1.5 text-[11px] text-slate-500">
                    Si omites https:// lo agregamos automáticamente para que cualquier cámara abra
                    el enlace.
                  </p>
                </div>
              )}

              {state.mode === 'whatsapp' && (
                <div className="space-y-3.5">
                  <div>
                    <label className={LABEL_CLASS}>
                      Número de WhatsApp (incluye código de país)
                    </label>
                    <input
                      type="tel"
                      value={state.fields.whatsappPhone}
                      onChange={(e) => updateField('whatsappPhone', e.target.value)}
                      placeholder="+57 314 587 3108"
                      className={`${INPUT_CLASS} font-mono`}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Mensaje prellenado (opcional)</label>
                    <textarea
                      rows={3}
                      value={state.fields.whatsappMessage}
                      onChange={(e) => updateField('whatsappMessage', e.target.value)}
                      placeholder="Hola, vi tu código QR y quiero cotizar..."
                      className={`${INPUT_CLASS} resize-y`}
                    />
                  </div>
                </div>
              )}

              {state.mode === 'wifi' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className={LABEL_CLASS}>Nombre de la red (SSID)</label>
                    <input
                      type="text"
                      value={state.fields.wifiSsid}
                      onChange={(e) => updateField('wifiSsid', e.target.value)}
                      placeholder="Ej: Cafe_Clientes_5G"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Tipo de seguridad</label>
                    <select
                      value={state.fields.wifiEncryption}
                      onChange={(e) =>
                        updateField(
                          'wifiEncryption',
                          e.target.value as QrPayloadFields['wifiEncryption']
                        )
                      }
                      className={INPUT_CLASS}
                    >
                      <option value="WPA" className="bg-slate-950">
                        WPA / WPA2 / WPA3 (Recomendado)
                      </option>
                      <option value="WEP" className="bg-slate-950">
                        WEP
                      </option>
                      <option value="nopass" className="bg-slate-950">
                        Sin contraseña (Red abierta)
                      </option>
                    </select>
                  </div>
                  {state.fields.wifiEncryption !== 'nopass' && (
                    <div className="sm:col-span-2">
                      <label className={LABEL_CLASS}>Contraseña del Wi-Fi</label>
                      <input
                        type="text"
                        value={state.fields.wifiPassword}
                        onChange={(e) => updateField('wifiPassword', e.target.value)}
                        placeholder="Escribe la clave exacta"
                        className={`${INPUT_CLASS} font-mono`}
                      />
                    </div>
                  )}
                  <label className="sm:col-span-2 flex items-center gap-2 text-xs text-slate-400 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={state.fields.wifiHidden}
                      onChange={(e) => updateField('wifiHidden', e.target.checked)}
                      className="rounded border-slate-700 bg-slate-950 text-blue-600 focus:ring-blue-500"
                    />
                    <span>Es una red Wi-Fi oculta (SSID oculto)</span>
                  </label>
                </div>
              )}

              {state.mode === 'vcard' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className={LABEL_CLASS}>Nombre</label>
                    <input
                      type="text"
                      value={state.fields.vcardFirstName}
                      onChange={(e) => updateField('vcardFirstName', e.target.value)}
                      placeholder="Juan Diego"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Apellido</label>
                    <input
                      type="text"
                      value={state.fields.vcardLastName}
                      onChange={(e) => updateField('vcardLastName', e.target.value)}
                      placeholder="Ríos Sáenz"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Empresa / Organización</label>
                    <input
                      type="text"
                      value={state.fields.vcardOrg}
                      onChange={(e) => updateField('vcardOrg', e.target.value)}
                      placeholder="JuanDRSoft"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Cargo</label>
                    <input
                      type="text"
                      value={state.fields.vcardTitle}
                      onChange={(e) => updateField('vcardTitle', e.target.value)}
                      placeholder="Director de Tecnología"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Teléfono / Celular</label>
                    <input
                      type="tel"
                      value={state.fields.vcardPhone}
                      onChange={(e) => updateField('vcardPhone', e.target.value)}
                      placeholder="+57 314 587 3108"
                      className={`${INPUT_CLASS} font-mono`}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Correo electrónico</label>
                    <input
                      type="email"
                      value={state.fields.vcardEmail}
                      onChange={(e) => updateField('vcardEmail', e.target.value)}
                      placeholder="contacto@empresa.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={LABEL_CLASS}>Sitio web (opcional)</label>
                    <input
                      type="url"
                      value={state.fields.vcardWebsite}
                      onChange={(e) => updateField('vcardWebsite', e.target.value)}
                      placeholder="https://juandrsoft.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              )}

              {state.mode === 'email' && (
                <div className="space-y-3.5">
                  <div>
                    <label className={LABEL_CLASS}>Correo de destino</label>
                    <input
                      type="email"
                      value={state.fields.emailTo}
                      onChange={(e) => updateField('emailTo', e.target.value)}
                      placeholder="ventas@tuempresa.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Asunto (opcional)</label>
                    <input
                      type="text"
                      value={state.fields.emailSubject}
                      onChange={(e) => updateField('emailSubject', e.target.value)}
                      placeholder="Solicitud de cotización"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Mensaje inicial (opcional)</label>
                    <textarea
                      rows={3}
                      value={state.fields.emailBody}
                      onChange={(e) => updateField('emailBody', e.target.value)}
                      placeholder="Hola, quiero recibir información sobre..."
                      className={`${INPUT_CLASS} resize-y`}
                    />
                  </div>
                </div>
              )}

              {state.mode === 'text' && (
                <div>
                  <label className={LABEL_CLASS}>Texto o código</label>
                  <textarea
                    rows={4}
                    value={state.fields.text}
                    onChange={(e) => updateField('text', e.target.value)}
                    placeholder="Escribe cualquier texto, cupón de descuento o instrucción..."
                    className={`${INPUT_CLASS} resize-y`}
                  />
                </div>
              )}
            </section>

            {/* 2. Personalización visual */}
            <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/30 flex items-center justify-center text-violet-400">
                  <Palette className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">Diseño y Marca</h2>
                  <p className="text-xs text-slate-400">
                    Colores, forma de los módulos, logo central y etiqueta inferior
                  </p>
                </div>
              </div>

              {/* Presets de color + Pickers */}
              <div className="space-y-3">
                <label className={LABEL_CLASS}>Paletas rápidas</label>
                <div className="flex flex-wrap items-center gap-2">
                  {QR_COLOR_PRESETS.map((preset) => {
                    const active =
                      state.design.fgColor.toLowerCase() === preset.fg.toLowerCase() &&
                      state.design.bgColor.toLowerCase() === preset.bg.toLowerCase()
                    return (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() =>
                          setState((prev) => ({
                            ...prev,
                            design: { ...prev.design, fgColor: preset.fg, bgColor: preset.bg }
                          }))
                        }
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                          active
                            ? 'border-blue-500 bg-blue-500/15 text-white'
                            : 'border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/25"
                          style={{ backgroundColor: preset.fg }}
                        />
                        <span>{preset.name}</span>
                      </button>
                    )
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label className={LABEL_CLASS}>Color del código QR</label>
                    <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2 cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="color"
                          value={state.design.fgColor}
                          onChange={(e) => updateDesign('fgColor', e.target.value)}
                          className="w-6 h-6 bg-transparent border-0 cursor-pointer"
                        />
                        <span className="text-sm font-mono text-white">
                          {state.design.fgColor.toUpperCase()}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-500">Oscuro recomendado</span>
                    </label>
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Color de fondo</label>
                    <label
                      className={`flex items-center justify-between gap-3 rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2 cursor-pointer ${
                        state.design.transparentBg ? 'opacity-50' : ''
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="color"
                          disabled={state.design.transparentBg}
                          value={state.design.bgColor}
                          onChange={(e) => updateDesign('bgColor', e.target.value)}
                          className="w-6 h-6 bg-transparent border-0 cursor-pointer"
                        />
                        <span className="text-sm font-mono text-white">
                          {state.design.transparentBg
                            ? 'TRANSPARENTE'
                            : state.design.bgColor.toUpperCase()}
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={state.design.transparentBg}
                    onChange={(e) => updateDesign('transparentBg', e.target.checked)}
                    className="rounded border-slate-700 bg-slate-950 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Exportar con fondo transparente (ideal para montar sobre piezas gráficas)</span>
                </label>
              </div>

              {/* Estilo de módulos + Logo */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800/70">
                <div>
                  <label className={LABEL_CLASS}>Estilo de los módulos</label>
                  <div className="grid grid-cols-3 gap-2">
                    {MODULE_STYLES.map((st) => {
                      const active = state.design.moduleStyle === st.id
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => updateDesign('moduleStyle', st.id)}
                          className={`py-2.5 px-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-blue-600 text-white border-blue-500 shadow'
                              : 'bg-slate-950/70 text-slate-300 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {st.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <label className={LABEL_CLASS}>Logo en el centro (opcional)</label>
                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                  {state.design.logoDataUrl ? (
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-700/80 bg-slate-950/70 p-2">
                      <div className="bg-white rounded-lg p-1.5 flex items-center justify-center w-10 h-10 shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={state.design.logoDataUrl}
                          alt="Logo del QR"
                          className="max-h-7 max-w-7 object-contain"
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
                          onClick={() => updateDesign('logoDataUrl', null)}
                          aria-label="Quitar logo"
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
                      <span>Subir logo (PNG, SVG, JPG)</span>
                    </button>
                  )}
                </div>

                {state.design.logoDataUrl && (
                  <div className="sm:col-span-2">
                    <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
                      <span>Tamaño del logo central</span>
                      <span className="font-mono text-slate-400">
                        {Math.round(state.design.logoScale * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.14}
                      max={0.24}
                      step={0.01}
                      value={state.design.logoScale}
                      onChange={(e) => updateDesign('logoScale', Number(e.target.value))}
                      className="w-full accent-blue-500 cursor-pointer"
                    />
                  </div>
                )}
              </div>

              {/* Etiqueta / Marco inferior */}
              <div className="pt-4 border-t border-slate-800/70 space-y-3">
                <label className="flex items-center gap-2.5 text-sm font-medium text-slate-200 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={state.design.frameEnabled}
                    onChange={(e) => updateDesign('frameEnabled', e.target.checked)}
                    className="rounded border-slate-700 bg-slate-950 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Incluir etiqueta de llamado a la acción debajo del QR</span>
                </label>

                {state.design.frameEnabled && (
                  <div>
                    <input
                      type="text"
                      maxLength={38}
                      value={state.design.frameText}
                      onChange={(e) => updateDesign('frameText', e.target.value)}
                      placeholder="Ej: Escanea para ver el menú"
                      className={INPUT_CLASS}
                    />
                  </div>
                )}
              </div>

              {/* Opciones técnicas de exportación */}
              <div className="pt-4 border-t border-slate-800/70 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className={LABEL_CLASS}>Resolución PNG</label>
                  <select
                    value={state.design.exportSize}
                    onChange={(e) =>
                      updateDesign('exportSize', Number(e.target.value) as QrExportSize)
                    }
                    className={INPUT_CLASS}
                  >
                    {EXPORT_SIZES.map((s) => (
                      <option key={s.value} value={s.value} className="bg-slate-950">
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={LABEL_CLASS}>Margen blanco (Quiet Zone)</label>
                  <select
                    value={state.design.quietZone}
                    onChange={(e) => updateDesign('quietZone', Number(e.target.value))}
                    className={INPUT_CLASS}
                  >
                    <option value={2} className="bg-slate-950">
                      Compacto (2 módulos)
                    </option>
                    <option value={4} className="bg-slate-950">
                      Estándar (4 módulos)
                    </option>
                    <option value={6} className="bg-slate-950">
                      Amplio (6 módulos)
                    </option>
                  </select>
                </div>

                <div>
                  <label className={LABEL_CLASS}>Corrección de errores</label>
                  <select
                    value={generated?.effectiveLevel ?? state.design.errorCorrection}
                    disabled={Boolean(state.design.logoDataUrl)}
                    onChange={(e) =>
                      updateDesign(
                        'errorCorrection',
                        e.target.value as QrErrorCorrectionLevel
                      )
                    }
                    className={`${INPUT_CLASS} disabled:opacity-65`}
                  >
                    {ERROR_LEVELS.map((lvl) => (
                      <option key={lvl.value} value={lvl.value} className="bg-slate-950">
                        {lvl.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>
          </div>

          {/* COLUMNA DERECHA: VISTA PREVIA EN VIVO Y DESCARGA */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/75 backdrop-blur-xl p-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Vista previa en vivo
                </span>
                {generated && (
                  <span className="text-[11px] font-mono text-slate-400">
                    {generated.moduleCount}×{generated.moduleCount} · Nivel{' '}
                    <strong className="text-slate-200">{generated.effectiveLevel}</strong>
                  </span>
                )}
              </div>

              {/* Contenedor del QR */}
              <div
                className="rounded-2xl border border-slate-800 p-6 flex items-center justify-center min-h-[300px]"
                style={
                  state.design.transparentBg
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
                {generated ? (
                  <div
                    className="w-full max-w-[280px] rounded-xl overflow-hidden shadow-2xl shadow-black/40 [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
                    dangerouslySetInnerHTML={{ __html: generated.svg }}
                  />
                ) : (
                  <div className="text-center max-w-xs space-y-2 py-8">
                    <QrCode className="w-10 h-10 text-slate-600 mx-auto" />
                    <p className="text-sm font-semibold text-slate-300">
                      Completa los datos para generar tu QR
                    </p>
                    <p className="text-xs text-slate-500">
                      El código aparecerá al instante mientras escribes.
                    </p>
                  </div>
                )}
              </div>

              {/* Indicador de contraste / legibilidad */}
              {generated && (
                <div
                  className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs ${
                    contrast.isLowContrast || contrast.isInverted
                      ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                      : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                  }`}
                >
                  {contrast.isLowContrast || contrast.isInverted ? (
                    <>
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                      <span>
                        {contrast.isInverted
                          ? 'El color del QR es más claro que el fondo. Usa un QR oscuro sobre fondo claro para asegurar lectura en todos los celulares.'
                          : 'Contraste bajo entre el QR y el fondo. Oscurece el color del código para evitar fallos al escanear.'}
                      </span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                      <span>
                        Contraste óptimo ({contrast.ratio.toFixed(1)}:1). Listo para escanear en
                        iOS y Android.
                      </span>
                    </>
                  )}
                </div>
              )}

              {/* Botones de descarga */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  disabled={!generated || isExporting !== null}
                  onClick={handleDownloadPng}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all active:scale-[0.99] cursor-pointer"
                >
                  {isExporting === 'png' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  <span>Descargar PNG HD ({state.design.exportSize} px)</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    disabled={!generated}
                    onClick={handleDownloadSvg}
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 disabled:opacity-50 text-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <FileCode2 className="w-4 h-4 text-cyan-400" />
                    <span>Descargar SVG</span>
                  </button>

                  <button
                    type="button"
                    disabled={!generated || isExporting !== null}
                    onClick={handleCopyPng}
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 disabled:opacity-50 text-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {isExporting === 'copy' ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Copy className="w-4 h-4 text-violet-400" />
                    )}
                    <span>Copiar PNG</span>
                  </button>
                </div>
              </div>

              {/* Contenido codificado */}
              {payload && (
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                    <span className="uppercase font-mono tracking-wider">Contenido codificado</span>
                    <span className="font-mono">{payload.length} caracteres</span>
                  </div>
                  <p className="text-xs font-mono text-slate-300 break-all line-clamp-3">
                    {payload}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sección SEO informativa + FAQ + CTA */}
        <section className="mt-20 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: ShieldCheck,
                title: 'Sin caducidad ni intermediarios',
                desc: 'A diferencia de generadores que secuestran tu enlace con acortadores de pago, aquí generamos códigos QR estáticos directos que nunca vencen.'
              },
              {
                icon: FileCode2,
                title: 'Vectorial SVG y PNG hasta 2048 px',
                desc: 'Descarga en SVG para imprenta profesional, señalética o Figma, o en PNG de alta definición listo para redes y presentaciones.'
              },
              {
                icon: Sparkles,
                title: 'Privacidad 100% en tu navegador',
                desc: 'Tus contraseñas Wi-Fi, contactos y logos se procesan localmente en tu equipo sin subir datos a ningún servidor externo.'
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
          <div className="rounded-3xl border border-violet-500/25 bg-gradient-to-br from-slate-900/90 via-[#0C1426] to-violet-950/35 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                Ingeniería a medida · JuanDRSoft
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                ¿Necesitas QR dinámicos con analítica, menús digitales o control de acceso?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Diseñamos plataformas a la medida para restaurantes, eventos, logística y
                comercios: trazabilidad por código QR, validación de entradas, catálogos conectados
                a WhatsApp y reportes en tiempo real.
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

      {/* Modal de Historial Local */}
      {historyOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setHistoryOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#0B1120] p-6 shadow-2xl max-h-[80vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white">Historial local de códigos QR</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Guardado únicamente en este navegador (máx. 10 registros)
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
                  Aún no has guardado códigos QR. Usa el botón{' '}
                  <strong className="text-slate-200">Guardar</strong> para conservar tus diseños
                  frecuentes aquí.
                </div>
              ) : (
                history.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-4 h-4 rounded-full border border-white/25 shrink-0"
                        style={{ backgroundColor: entry.state.design.fgColor }}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white truncate">{entry.label}</p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          <span className="uppercase font-mono">{entry.state.mode}</span> ·{' '}
                          {new Date(entry.savedAt).toLocaleString('es-CO', {
                            dateStyle: 'short',
                            timeStyle: 'short'
                          })}
                        </p>
                      </div>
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
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
