'use client'

import { ArrowRight, Bot, Layers, Terminal } from 'lucide-react'
import { PointerEvent, useEffect, useRef, useState } from 'react'

interface MetricItem {
  id: string
  value: string
  valueClass: string
  label: string
}

const METRICS: MetricItem[] = [
  {
    id: 'projects',
    value: '+100',
    valueClass: 'text-white',
    label: 'Productos y sistemas desplegados en producción'
  },
  {
    id: 'global',
    value: 'Global',
    valueClass: 'text-cyan-400',
    label: 'Clientes activos en EE. UU., Europa y LATAM'
  },
  {
    id: 'sprints',
    value: 'Sprints',
    valueClass: 'text-blue-400',
    label: 'Entregas semanales funcionales y verificables'
  },
  {
    id: 'rating',
    value: '5.0 ★',
    valueClass: 'text-white',
    label: 'Calificación verificada en entregas internacionales'
  }
]

const StudioHero = () => {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [projectsCount, setProjectsCount] = useState(100)
  const [ratingValue, setRatingValue] = useState(5.0)

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    let frameId = 0
    const duration = 1150
    const start = performance.now()

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - progress, 3)

      setProjectsCount(Math.round(eased * 100))
      setRatingValue(Number((eased * 5).toFixed(1)))

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick)
      }
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [])

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = sectionRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--hero-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--hero-y', `${e.clientY - rect.top}px`)
  }

  const getDisplayValue = (metric: MetricItem) => {
    if (metric.id === 'projects') return `+${projectsCount}`
    if (metric.id === 'rating') return `${ratingValue.toFixed(1)} ★`
    return metric.value
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-24 overflow-hidden"
    >
      {/* Cuadrícula base */}
      <div className="absolute inset-0 bg-tech-grid pointer-events-none" />

      {/* Aura interactiva que sigue suavemente el cursor en el Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(520px circle at var(--hero-x, 50%) var(--hero-y, 32%), rgba(56, 189, 248, 0.12), transparent 65%)'
        }}
      />

      {/* Haces de luz viajando por la cuadrícula tecnológica (visibles en móvil y desktop) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[18%] sm:top-[22%] inset-x-0 h-px">
          <div className="w-40 sm:w-56 h-px bg-gradient-to-r from-transparent via-cyan-400/75 to-transparent animate-beam-x" />
        </div>
        <div className="absolute top-[56%] sm:top-[58%] inset-x-0 h-px">
          <div className="w-44 sm:w-64 h-px bg-gradient-to-r from-transparent via-blue-400/65 to-transparent animate-beam-x-delayed" />
        </div>
        <div className="absolute left-[12%] sm:left-[24%] inset-y-0 w-px">
          <div className="h-36 sm:h-44 w-px bg-gradient-to-b from-transparent via-blue-400/55 to-transparent animate-beam-y" />
        </div>
        <div className="absolute right-[12%] sm:right-[24%] inset-y-0 w-px">
          <div className="h-40 sm:h-48 w-px bg-gradient-to-b from-transparent via-cyan-400/55 to-transparent animate-beam-y-delayed" />
        </div>
      </div>

      {/* Anillo orbital proporcionado para móvil, tablet y desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[32%] sm:top-[40%] left-1/2 w-[310px] h-[310px] sm:w-[540px] sm:h-[540px] lg:w-[700px] lg:h-[700px] rounded-full border border-blue-500/15 sm:border-blue-500/10 animate-hero-ring"
      >
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-cyan-400/90 shadow-[0_0_14px_rgba(34,211,238,0.95)]" />
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-blue-500/90 shadow-[0_0_12px_rgba(59,130,246,0.95)]" />
      </div>

      {/* Orbes ambientales optimizados para rendimiento móvil y desktop */}
      <div className="absolute -top-16 sm:-top-24 left-1/2 -translate-x-1/2 w-[340px] h-[240px] sm:w-[780px] sm:h-[420px] pointer-events-none">
        <div className="w-full h-full bg-blue-600/22 rounded-full blur-[95px] sm:blur-[130px] animate-orb-float" />
      </div>
      <div className="absolute top-36 right-2 sm:right-10 w-[190px] h-[190px] sm:w-[340px] sm:h-[340px] bg-cyan-500/14 rounded-full blur-[80px] sm:blur-[110px] pointer-events-none animate-orb-float-reverse" />
      <div className="absolute bottom-16 left-2 sm:left-8 w-[170px] h-[170px] sm:w-[260px] sm:h-[260px] bg-indigo-500/12 rounded-full blur-[75px] sm:blur-[100px] pointer-events-none animate-orb-float" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Chips flotantes de telemetría en pantallas anchas (xl+) */}
        <div
          aria-hidden="true"
          className="hidden xl:flex pointer-events-none absolute left-6 top-16 items-center gap-2.5 px-3.5 py-2 rounded-2xl border border-slate-800/90 bg-slate-900/75 backdrop-blur-md shadow-xl shadow-black/30 animate-float-chip"
        >
          <div className="w-7 h-7 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Terminal className="w-3.5 h-3.5" />
          </div>
          <div className="text-left">
            <div className="text-[11px] font-semibold text-slate-200 leading-tight">
              Deploy en Producción
            </div>
            <div className="text-[10px] font-mono text-emerald-400">CI/CD · 99.9% uptime</div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="hidden xl:flex pointer-events-none absolute right-6 top-24 items-center gap-2.5 px-3.5 py-2 rounded-2xl border border-slate-800/90 bg-slate-900/75 backdrop-blur-md shadow-xl shadow-black/30 animate-float-chip-delayed"
        >
          <div className="w-7 h-7 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Bot className="w-3.5 h-3.5" />
          </div>
          <div className="text-left">
            <div className="text-[11px] font-semibold text-slate-200 leading-tight">
              Agentes IA &amp; n8n
            </div>
            <div className="text-[10px] font-mono text-cyan-300">Flujos activos 24/7</div>
          </div>
        </div>

        {/* Badge Superior */}
        <div className="hero-enter inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-[11px] sm:text-sm font-medium leading-snug mb-6 sm:mb-8 backdrop-blur-sm max-w-full">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
          </span>
          <span>
            Desarrollo de Software en Colombia &amp; Automatización · América y Europa
          </span>
        </div>

        {/* Título Principal H1 */}
        <h1 className="hero-enter hero-delay-1 max-w-4xl mx-auto text-[34px] sm:text-5xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.12]">
          Software a medida,{' '}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent animate-gradient-text">
            SaaS y automatización
          </span>{' '}
          que escalan tu negocio.
        </h1>

        {/* Subtítulo */}
        <p className="hero-enter hero-delay-2 max-w-2xl mx-auto mt-5 sm:mt-6 text-sm sm:text-lg lg:text-xl text-slate-400 leading-relaxed">
          En <strong className="text-slate-200 font-semibold">JuanDRSoft</strong>, desde Colombia
          para el mundo, diseñamos y desarrollamos aplicaciones web, apps móviles y flujos
          inteligentes con IA, llevando tu producto desde la arquitectura inicial hasta producción
          sin fricción técnica.
        </p>

        {/* Botones de Acción */}
        <div className="hero-enter hero-delay-3 mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
          <a
            href="#cotizar"
            className="btn-shimmer group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold text-base shadow-xl shadow-blue-600/25 hover:shadow-blue-500/40 transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
          >
            <span>Cotizar mi proyecto</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#casos"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl border border-slate-700/80 bg-slate-900/70 hover:bg-slate-800/80 hover:border-blue-500/40 text-slate-200 hover:text-white font-semibold text-base transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
          >
            <Layers className="w-4 h-4 text-cyan-400 transition-transform duration-300 group-hover:rotate-6" />
            <span>Explorar casos de éxito</span>
          </a>
        </div>

        {/* Chips flotantes compactos para móvil y tablet (< xl) */}
        <div
          aria-hidden="true"
          className="hero-enter hero-delay-4 xl:hidden mt-8 grid grid-cols-2 gap-2.5 max-w-md mx-auto"
        >
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-800/90 bg-slate-900/70 backdrop-blur-md shadow-lg shadow-black/25 animate-float-chip">
            <div className="w-7 h-7 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
              <Terminal className="w-3.5 h-3.5" />
            </div>
            <div className="text-left min-w-0">
              <div className="text-[11px] font-semibold text-slate-200 leading-tight truncate">
                Producción
              </div>
              <div className="text-[10px] font-mono text-emerald-400 truncate">99.9% uptime</div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-800/90 bg-slate-900/70 backdrop-blur-md shadow-lg shadow-black/25 animate-float-chip-delayed">
            <div className="w-7 h-7 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
              <Bot className="w-3.5 h-3.5" />
            </div>
            <div className="text-left min-w-0">
              <div className="text-[11px] font-semibold text-slate-200 leading-tight truncate">
                IA &amp; n8n
              </div>
              <div className="text-[10px] font-mono text-cyan-300 truncate">Activos 24/7</div>
            </div>
          </div>
        </div>

        {/* Barra de Métricas / Confianza */}
        <div className="hero-enter hero-delay-4 mt-10 sm:mt-16 pt-8 sm:pt-10 border-t border-slate-800/80 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-8 text-left">
          {METRICS.map((metric) => (
            <div
              key={metric.id}
              className="studio-card p-3.5 sm:p-4 rounded-2xl bg-slate-900/45 border border-slate-800/60"
            >
              <div
                className={`font-mono text-xl sm:text-3xl font-bold tabular-nums ${metric.valueClass}`}
              >
                {getDisplayValue(metric)}
              </div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1 leading-snug">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Indicador sutil de scroll */}
        <div className="hero-enter hero-delay-4 mt-9 sm:mt-12 flex justify-center">
          <a
            href="#servicios"
            aria-label="Desplazar hacia servicios"
            className="inline-flex flex-col items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-slate-500 hover:text-cyan-400 transition-colors"
          >
            <span className="w-5 h-8 rounded-full border border-slate-700 flex items-start justify-center p-1">
              <span className="w-1 h-2 rounded-full bg-cyan-400 animate-scroll-dot" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default StudioHero
