'use client'

import {
  ArrowRight,
  Barcode,
  Calculator,
  FileText,
  Percent,
  QrCode,
  Receipt,
  Sparkles,
  Wrench
} from 'lucide-react'
import Link from 'next/link'
import { getAvailableTools } from '@/data/tools'
import { ToolIconName, ToolItem } from '@/types/tools'

const ACCENT_ICON: Record<ToolItem['accent'], string> = {
  blue: 'bg-blue-500/15 border-blue-500/30 text-blue-400',
  cyan: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-400',
  emerald: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
  violet: 'bg-violet-500/15 border-violet-500/30 text-violet-400'
}

function renderIcon(name: ToolIconName) {
  const cls = 'w-5 h-5'
  switch (name) {
    case 'file-text':
      return <FileText className={cls} />
    case 'receipt':
      return <Receipt className={cls} />
    case 'calculator':
      return <Calculator className={cls} />
    case 'qr-code':
      return <QrCode className={cls} />
    case 'barcode':
      return <Barcode className={cls} />
    case 'percent':
      return <Percent className={cls} />
  }
}

export default function ToolsShowcaseSection() {
  const tools = getAvailableTools()

  return (
    <section
      id="herramientas"
      className="relative py-24 border-t border-slate-800/70 bg-[#070B14] overflow-hidden"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[42rem] h-[18rem] rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-semibold uppercase tracking-wider">
              <Wrench className="w-3.5 h-3.5" />
              <span>Herramientas Gratuitas · Sin Registro</span>
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Prueba nuestra ingeniería con{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                utilidades reales para tu negocio
              </span>
            </h2>
            <p className="mt-3 text-slate-400 text-base leading-relaxed">
              Creamos herramientas web gratuitas usadas a diario por freelancers y empresas en
              Colombia y LATAM para cotizar, cobrar, calcular impuestos y generar códigos en
              segundos.
            </p>
          </div>

          <Link
            href="/herramientas"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-700 bg-slate-900/80 hover:border-blue-500/60 hover:text-white text-slate-200 text-sm font-semibold transition-all shrink-0 self-start lg:self-auto"
          >
            <span>Ver catálogo completo</span>
            <ArrowRight className="w-4 h-4 text-blue-400" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((tool, idx) => (
            <Link
              key={tool.slug}
              href={`/herramientas/${tool.slug}`}
              className={`reveal reveal-delay-${(idx % 3) + 1} studio-card group rounded-2xl p-6 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${ACCENT_ICON[tool.accent]}`}
                  >
                    {renderIcon(tool.icon)}
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border border-emerald-500/25 bg-emerald-500/10 text-emerald-300">
                    <Sparkles className="w-3 h-3" />
                    Gratis
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                  {tool.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed line-clamp-3">
                  {tool.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800/70 flex items-center justify-between text-xs font-semibold text-blue-400 group-hover:text-cyan-300 transition-colors">
                <span>Abrir herramienta</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
