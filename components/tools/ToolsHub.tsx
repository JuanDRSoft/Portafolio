'use client'

import {
  ArrowRight,
  Barcode,
  Calculator,
  CheckCircle2,
  Clock,
  FileText,
  Percent,
  QrCode,
  Receipt,
  Sparkles,
  Wrench
} from 'lucide-react'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { TOOLS } from '@/data/tools'
import { ToolCategory, ToolIconName, ToolItem } from '@/types/tools'

const CATEGORY_FILTERS: { id: 'all' | ToolCategory; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'ventas', label: 'Ventas y Negocios' },
  { id: 'finanzas', label: 'Finanzas' },
  { id: 'ia', label: 'Negocios e IA' },
  { id: 'productividad', label: 'Productividad' }
]

const ACCENT_STYLES: Record<
  ToolItem['accent'],
  { iconBg: string; iconText: string; badgeBorder: string; badgeText: string }
> = {
  blue: {
    iconBg: 'bg-blue-500/15 border-blue-500/30',
    iconText: 'text-blue-400',
    badgeBorder: 'border-blue-500/30 bg-blue-500/10',
    badgeText: 'text-blue-300'
  },
  cyan: {
    iconBg: 'bg-cyan-500/15 border-cyan-500/30',
    iconText: 'text-cyan-400',
    badgeBorder: 'border-cyan-500/30 bg-cyan-500/10',
    badgeText: 'text-cyan-300'
  },
  emerald: {
    iconBg: 'bg-emerald-500/15 border-emerald-500/30',
    iconText: 'text-emerald-400',
    badgeBorder: 'border-emerald-500/30 bg-emerald-500/10',
    badgeText: 'text-emerald-300'
  },
  violet: {
    iconBg: 'bg-violet-500/15 border-violet-500/30',
    iconText: 'text-violet-400',
    badgeBorder: 'border-violet-500/30 bg-violet-500/10',
    badgeText: 'text-violet-300'
  }
}

function renderToolIcon(name: ToolIconName, className: string) {
  switch (name) {
    case 'file-text':
      return <FileText className={className} />
    case 'receipt':
      return <Receipt className={className} />
    case 'calculator':
      return <Calculator className={className} />
    case 'qr-code':
      return <QrCode className={className} />
    case 'barcode':
      return <Barcode className={className} />
    case 'percent':
      return <Percent className={className} />
  }
}

export default function ToolsHub() {
  const [activeCategory, setActiveCategory] = useState<'all' | ToolCategory>('all')

  const filteredTools = useMemo(() => {
    if (activeCategory === 'all') return TOOLS
    return TOOLS.filter((tool) => tool.category === activeCategory)
  }, [activeCategory])

  return (
    <main className="relative min-h-screen bg-[#070B14] pt-28 pb-24 overflow-hidden">
      {/* Fondo tecnológico sutil consistente con el Home */}
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-70" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[46rem] h-[22rem] rounded-full bg-blue-600/15 blur-[130px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-semibold tracking-wide uppercase">
            <Wrench className="w-3.5 h-3.5" />
            <span>Laboratorio de Herramientas · JuanDRSoft</span>
          </div>

          <h1 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]">
            Herramientas gratuitas para{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              acelerar tu negocio
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-400 leading-relaxed">
            Utilidades prácticas construidas con el mismo estándar de ingeniería que aplicamos en
            los productos SaaS de nuestros clientes. Úsalas gratis, sin crear cuenta y directo desde
            tu navegador.
          </p>
        </div>

        {/* Filtros de categoría */}
        <div className="mt-10 flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {CATEGORY_FILTERS.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-600/25'
                    : 'bg-slate-900/70 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Grid de herramientas */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTools.map((tool) => {
            const accent = ACCENT_STYLES[tool.accent]
            const isAvailable = tool.status === 'available'

            return (
              <article
                key={tool.slug}
                className={`studio-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between ${
                  isAvailable ? 'ring-1 ring-blue-500/25' : 'opacity-85'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center ${accent.iconBg}`}
                    >
                      {renderToolIcon(tool.icon, `w-6 h-6 ${accent.iconText}`)}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                        isAvailable
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                          : 'border-slate-700 bg-slate-800/70 text-slate-400'
                      }`}
                    >
                      {isAvailable ? (
                        <Sparkles className="w-3.5 h-3.5" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      <span>{tool.badge}</span>
                    </span>
                  </div>

                  <div className="mt-5">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      {tool.categoryLabel}
                    </span>
                    <h2 className="mt-1.5 text-xl sm:text-2xl font-bold text-white">
                      {tool.title}
                    </h2>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-400 leading-relaxed">
                      {tool.description}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2">
                    {tool.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-800/70 flex items-center justify-between gap-4">
                  {isAvailable ? (
                    <Link
                      href={`/herramientas/${tool.slug}`}
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all active:scale-95"
                    >
                      <span>Abrir herramienta</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between w-full gap-3">
                      <span className="text-xs text-slate-500 font-medium">
                        En desarrollo · Sin costo
                      </span>
                      <a
                        href={`https://wa.me/573145873108?text=${encodeURIComponent(
                          `Hola Juan Diego, me interesa que lancen pronto la herramienta "${tool.title}" en JuanDRSoft.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        <span>Solicitar prioridad</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {/* Banner de conversión a desarrollo a medida */}
        <section className="mt-16 rounded-3xl border border-blue-500/25 bg-gradient-to-br from-slate-900/90 via-[#0C1426] to-blue-950/40 p-8 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                Software a la medida
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                ¿Necesitas una herramienta así integrada a tu empresa?
              </h2>
              <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                Construimos cotizadores corporativos con catálogo de inventario, aprobaciones en
                línea, conexión a tu CRM/ERP, facturación y envíos automáticos por WhatsApp o
                correo electrónico.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/#cotizar"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all"
              >
                <span>Cotizar un proyecto a medida</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
