import { ArrowRight, Layers } from 'lucide-react'

const METRICS = [
  {
    value: '+100',
    valueClass: 'text-white',
    label: 'Productos y sistemas desplegados en producción'
  },
  {
    value: 'Global',
    valueClass: 'text-cyan-400',
    label: 'Clientes activos en EE. UU., Europa y LATAM'
  },
  {
    value: 'Sprints',
    valueClass: 'text-blue-400',
    label: 'Entregas semanales funcionales y verificables'
  },
  {
    value: '5.0 ★',
    valueClass: 'text-white',
    label: 'Calificación verificada en entregas internacionales'
  }
]

const StudioHero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Fondos ambientales y cuadrícula */}
      <div className="absolute inset-0 bg-tech-grid pointer-events-none" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] bg-blue-600/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-36 right-10 w-[340px] h-[340px] bg-cyan-500/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge Superior */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs sm:text-sm font-medium mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
          </span>
          <span>
            Desarrollo de Software en Colombia &amp; Automatización · Clientes en América y Europa
          </span>
        </div>

        {/* Título Principal H1 */}
        <h1 className="max-w-4xl mx-auto text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.12]">
          Construimos software a medida, plataformas{' '}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            SaaS y automatizaciones
          </span>{' '}
          que escalan tu operación.
        </h1>

        {/* Subtítulo */}
        <p className="max-w-2xl mx-auto mt-6 text-base sm:text-lg lg:text-xl text-slate-400 leading-relaxed">
          En <strong className="text-slate-200 font-semibold">JuanDRSoft</strong>, desde Colombia
          para el mundo, diseñamos y desarrollamos aplicaciones web, apps móviles y flujos
          inteligentes con IA, llevando tu producto desde la arquitectura inicial hasta producción
          sin fricción técnica.
        </p>

        {/* Botones de Acción */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#cotizar"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold text-base shadow-xl shadow-blue-600/25 transition-all active:scale-95"
          >
            <span>Cotizar mi proyecto</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#casos"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl border border-slate-700/80 bg-slate-900/70 hover:bg-slate-800/80 text-slate-200 hover:text-white font-semibold text-base transition-all"
          >
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>Explorar casos de éxito</span>
          </a>
        </div>

        {/* Barra de Métricas / Confianza */}
        <div className="mt-16 pt-10 border-t border-slate-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-left">
          {METRICS.map((metric) => (
            <div
              key={metric.value}
              className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60"
            >
              <div className={`font-mono text-2xl sm:text-3xl font-bold ${metric.valueClass}`}>
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StudioHero
