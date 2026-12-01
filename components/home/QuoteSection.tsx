'use client'

import {
  ArrowUpRight,
  CheckCircle,
  Linkedin,
  Mail,
  MessageSquare,
  Phone
} from 'lucide-react'
import { FormEvent, ReactNode, useState } from 'react'

type CurrencyCode = 'COP' | 'USD' | 'EUR'

interface CurrencyConfig {
  code: CurrencyCode
  label: string
  symbol: string
  placeholder: string
  presets: { value: string; label: string }[]
}

const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  COP: {
    code: 'COP',
    label: 'COP',
    symbol: '$',
    placeholder: 'O escribe un presupuesto libre (ej. 8.000.000)',
    presets: [
      { value: '$2,000,000 - $5,000,000 COP', label: '$2M – $5M' },
      { value: '$5,000,000 - $12,000,000 COP', label: '$5M – $12M' },
      { value: '$12,000,000 - $25,000,000 COP', label: '$12M – $25M' },
      { value: '+$25,000,000 COP / A definir', label: '+$25M / Definir' }
    ]
  },
  USD: {
    code: 'USD',
    label: 'USD',
    symbol: '$',
    placeholder: 'O escribe un presupuesto libre (ej. 3,500)',
    presets: [
      { value: '$1,000 - $2,500 USD', label: '$1k – $2.5k' },
      { value: '$2,500 - $5,000 USD', label: '$2.5k – $5k' },
      { value: '$5,000 - $10,000 USD', label: '$5k – $10k' },
      { value: '+$10,000 USD / A definir', label: '+$10k / Definir' }
    ]
  },
  EUR: {
    code: 'EUR',
    label: 'EUR',
    symbol: '€',
    placeholder: 'O escribe un presupuesto libre (ej. 3.500)',
    presets: [
      { value: '€1,000 - €2,500 EUR', label: '€1k – €2.5k' },
      { value: '€2,500 - €5,000 EUR', label: '€2.5k – €5k' },
      { value: '€5,000 - €10,000 EUR', label: '€5k – €10k' },
      { value: '+€10,000 EUR / A definir', label: '+€10k / Definir' }
    ]
  }
}

const CURRENCY_LIST: CurrencyCode[] = ['COP', 'USD', 'EUR']

const SERVICE_OPTIONS = [
  {
    value: 'Plataforma SaaS / Web App',
    title: 'SaaS / Web App',
    subtitle: 'Plataforma a medida'
  },
  {
    value: 'App Móvil iOS/Android',
    title: 'App Móvil',
    subtitle: 'iOS & Android'
  },
  {
    value: 'Automatización / IA',
    title: 'Automatización & IA',
    subtitle: 'WhatsApp, n8n, LLMs'
  },
  {
    value: 'Logística, Mapas o Consultoría',
    title: 'Mapas / Otro',
    subtitle: 'Rastreo o sistema'
  }
]

const DIRECT_CHANNELS = [
  {
    name: 'WhatsApp',
    detail: '+57 314 587 3108',
    hint: 'Respuesta rápida por chat',
    href: 'https://wa.me/573145873108',
    external: true,
    icon: Phone,
    iconClasses: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400',
    hoverBorder: 'hover:border-emerald-500/45'
  },
  {
    name: 'Correo Electrónico',
    detail: 'juandrsoft@gmail.com',
    hint: 'Envíanos requerimientos o RFP',
    href: 'mailto:juandrsoft@gmail.com',
    external: false,
    icon: Mail,
    iconClasses: 'bg-blue-500/10 border-blue-500/25 text-blue-400',
    hoverBorder: 'hover:border-blue-500/45'
  },
  {
    name: 'LinkedIn',
    detail: 'Juan Diego Ríos Sáenz',
    hint: 'Conecta profesionalmente',
    href: 'https://www.linkedin.com/company/juandrsoft',
    external: true,
    icon: Linkedin,
    iconClasses: 'bg-cyan-500/10 border-cyan-500/25 text-cyan-400',
    hoverBorder: 'hover:border-cyan-500/45'
  }
]

interface FeedbackState {
  type: 'success' | 'warning'
  content: ReactNode
}

const QuoteSection = () => {
  const [selectedService, setSelectedService] = useState('Plataforma SaaS / Web App')
  const [currency, setCurrency] = useState<CurrencyCode>('COP')
  const [selectedBudgetIdx, setSelectedBudgetIdx] = useState(1)
  const [customBudget, setCustomBudget] = useState('')
  const [clientName, setClientName] = useState('')
  const [clientEmail, setClientEmail] = useState('')
  const [clientDetails, setClientDetails] = useState('')
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)

  const currentCurrency = CURRENCIES[currency]
  const resolvedBudget = customBudget.trim()
    ? `${currentCurrency.symbol}${customBudget.trim()} ${currency}`
    : currentCurrency.presets[selectedBudgetIdx].value

  const buildPayload = () => {
    const name = clientName.trim()
    const email = clientEmail.trim()
    const details = clientDetails.trim()

    if (!name || !email || !details) {
      setFeedback({
        type: 'warning',
        content:
          'Por favor completa tu nombre, correo electrónico y una breve descripción del proyecto.'
      })
      return null
    }

    return {
      name,
      email,
      details,
      text: `Hola equipo JuanDRSoft, me gustaría cotizar un proyecto:\n\n• *Cliente:* ${name}\n• *Correo:* ${email}\n• *Solución:* ${selectedService}\n• *Presupuesto estimado:* ${resolvedBudget}\n• *Detalles:* ${details}`
    }
  }

  const handleWhatsAppSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const payload = buildPayload()
    if (!payload) return

    const whatsappUrl = `https://wa.me/573145873108?text=${encodeURIComponent(payload.text)}`

    setFeedback({
      type: 'success',
      content: (
        <>
          <strong>¡Resumen listo!</strong> Abriendo WhatsApp directo con JuanDRSoft para{' '}
          <em>{payload.name}</em> ({selectedService} · {resolvedBudget}).
        </>
      )
    })

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  const handleEmailQuote = () => {
    const payload = buildPayload()
    if (!payload) return

    const subject = encodeURIComponent(`Cotización Proyecto: ${selectedService} - ${payload.name}`)
    const body = encodeURIComponent(payload.text.replace(/\*/g, ''))

    setFeedback({
      type: 'success',
      content: (
        <>
          Abriendo tu cliente de correo hacia <strong>juandrsoft@gmail.com</strong> con los detalles
          de tu solicitud ({resolvedBudget}).
        </>
      )
    })

    window.location.href = `mailto:juandrsoft@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section
      id="cotizar"
      className="py-20 lg:py-28 border-t border-slate-800/60 relative overflow-hidden"
    >
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto reveal">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 font-semibold">
              {'// Iniciemos tu Proyecto'}
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Cuéntanos qué quieres construir o automatizar
            </h2>
            <p className="mt-4 text-slate-400 text-base sm:text-lg">
              Selecciona el tipo de solución y recibe una propuesta técnica y estimación inicial en
              menos de 24 horas.
            </p>
          </div>

                              < div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                          {/* Formulario de Cotización */}
                          <div className="lg:col-span-8 studio-card rounded-3xl p-6 sm:p-10 border border-slate-800 reveal">
                            <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
                              {/* Selector visual de tipo de proyecto */}
                              <div>
                                <label className="block text-sm font-semibold text-slate-200 mb-3">
                                  1. ¿Qué tipo de solución necesitas?
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                  {SERVICE_OPTIONS.map((opt) => {
                                    const isSelected = selectedService === opt.value
                                    return (
                                      <button
                                        key={opt.value}
                                        type="button"
                                        onClick={() => setSelectedService(opt.value)}
                                        className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${isSelected
                                            ? 'border-blue-500 bg-blue-500/15 text-white'
                                            : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700'
                                          }`}
                                      >
                                <div className="font-semibold text-sm">{opt.title}</div>
                                <div
                                  className={`text-xs mt-0.5 ${isSelected ? 'text-blue-200/80' : 'text-slate-400'
                                    }`}
                                >
                                  {opt.subtitle}
                                </div>
                              </button>
                              )
                  })}
                          </div>
                        </div>

                        {/* Rango de inversión estimado + Selector de moneda + Monto libre */}
                        <div>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                            <label className="block text-sm font-semibold text-slate-200">
                              2. Presupuesto estimado del proyecto ({currency})
                            </label>

                            {/* Selector de Moneda */}
                            <div
                              role="group"
                              aria-label="Seleccionar moneda"
                              className="inline-flex items-center p-1 rounded-xl bg-slate-950/90 border border-slate-800 self-start sm:self-auto"
                            >
                              {CURRENCY_LIST.map((code) => {
                                const isActive = currency === code
                                return (
                                  <button
                                    key={code}
                                    type="button"
                                    onClick={() => setCurrency(code)}
                                    className={`px-3 py-1 rounded-lg font-mono text-xs font-semibold transition-all cursor-pointer ${isActive
                                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                                        : 'text-slate-400 hover:text-white'
                                      }`}
                                  >
                                    {code === 'COP'
                                      ? 'COP $'
                                      : code === 'USD'
                                        ? 'USD $'
                                        : 'EUR €'}
                                  </button>
                                )
                              })}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {currentCurrency.presets.map((opt, idx) => {
                              const isSelected = !customBudget.trim() && selectedBudgetIdx === idx
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  onClick={() => {
                                    setSelectedBudgetIdx(idx)
                                    setCustomBudget('')
                                  }}
                                  className={`text-center py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-mono transition-all cursor-pointer ${isSelected
                                      ? 'border-blue-500 bg-blue-500/15 text-white'
                                      : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700'
                                    }`}
                                >
                                  {opt.label}
                                </button>
                              )
                            })}
                          </div>

                          {/* Input de presupuesto libre */}
                          <div className="mt-3 relative">
                            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm text-slate-400">
                              {currentCurrency.symbol}
                            </span>
                            <input
                              type="text"
                              inputMode="decimal"
                              id="custom-budget"
                              aria-label={`Presupuesto personalizado en ${currency}`}
                              value={customBudget}
                              onChange={(e) => setCustomBudget(e.target.value)}
                              placeholder={currentCurrency.placeholder}
                              className={`w-full pl-9 pr-16 py-3 rounded-xl bg-slate-950/90 border text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${customBudget.trim()
                                  ? 'border-blue-500 bg-blue-500/5'
                                  : 'border-slate-800 focus:border-blue-500'
                                }`}
                            />
                            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs text-cyan-400 font-semibold">
                              {currency}
                            </span>
                          </div>
                        </div>

                        {/* Datos del cliente */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="client-name"
                              className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                            >
                              Tu Nombre / Empresa *
                            </label>
                            <input
                              type="text"
                              id="client-name"
                              required
                              value={clientName}
                              onChange={(e) => setClientName(e.target.value)}
                              placeholder="Ej. Carlos Méndez · TechLogistics"
                              className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="client-email"
                              className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                            >
                              Correo Electrónico *
                            </label>
                            <input
                              type="email"
                              id="client-email"
                              required
                              value={clientEmail}
                              onChange={(e) => setClientEmail(e.target.value)}
                              placeholder="carlos@tuempresa.com"
                              className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="client-details"
                            className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                          >
                            Resumen del Proyecto y Objetivos *
                          </label>
                <textarea
                            id="client-details"
                            rows={3}
                            required
                            value={clientDetails}
                            onChange={(e) => setClientDetails(e.target.value)}
                            placeholder="Describe brevemente qué problema quieres resolver, usuarios esperados o fecha ideal de lanzamiento..."
                            className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                          />
                        </div>

                            {/* Botones de Envío */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                            <button
                              type="submit"
                              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold text-base shadow-lg shadow-blue-600/25 transition-all active:scale-95 cursor-pointer"
                            >
                            <MessageSquare className="w-5 h-5" />
                            <span>Enviar Cotización por WhatsApp</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleEmailQuote}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-sm transition-all cursor-pointer"
                          >
                            <Mail className="w-4 h-4 text-blue-400" />
                            <span>Enviar por Correo</span>
                          </button>
                        </div>

                      {/* Caja de Confirmación Dinámica */}
                      {feedback && (
                        <div
                          className={`p-4 rounded-xl border text-sm flex items-start gap-3 ${feedback.type === 'success'
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                              : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                            }`}
                        >
                          <CheckCircle
                            className={`w-5 h-5 shrink-0 mt-0.5 ${feedback.type === 'success' ? 'text-emerald-400' : 'text-amber-400'
                              }`}
                          />
                          <div>{feedback.content}</div>
                        </div>
                      )}
                    </form>
          </div>

                {/* Canales de Contacto Directo */}
                <aside className="lg:col-span-4 studio-card rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col justify-between gap-6 reveal">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-blue-400 font-semibold">
                      {'// Contacto Directo'}
                    </span>
                    <h3 className="mt-2 text-2xl font-bold text-white">
                      ¿Prefieres escribirnos directamente?
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                      Elige tu canal preferido para agendar una llamada o compartir los detalles de tu
                      proyecto.
                    </p>

                    <div className="mt-6 space-y-3">
                      {DIRECT_CHANNELS.map((channel) => {
                        const Icon = channel.icon
                        return (
                          <a
                            key={channel.name}
                            href={channel.href}
                            target={channel.external ? '_blank' : undefined}
                            rel={channel.external ? 'noopener noreferrer' : undefined}
                            className={`group flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 ${channel.hoverBorder} hover:bg-slate-900/90 transition-all`}
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <div
                                className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${channel.iconClasses}`}
                              >
                                <Icon className="w-5 h-5" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-sm font-bold text-white">{channel.name}</div>
                                <div className="text-xs text-slate-300 font-mono truncate mt-0.5">
                                  {channel.detail}
                                </div>
                                <div className="text-[11px] text-slate-500 mt-0.5">{channel.hint}</div>
                              </div>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                          </a>
                        )
                      })}
                    </div>
                  </div>

                    <div className="pt-5 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs">
                      <span className="text-slate-400">Tiempo de respuesta</span>
                      <span className="font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                        &lt; 24 horas
                      </span>
                    </div>
                </aside>
              </div>
          </div>
        </section>
        )
}

        export default QuoteSection
