import { Cpu, Database, MonitorSmartphone } from 'lucide-react'

const STACK_LAYERS = [
  {
    title: 'Frontend & Mobile',
    description: 'Interfaces ultrarrápidas, responsivas y centradas en conversión.',
    icon: MonitorSmartphone,
    iconClasses: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    items: ['React 19', 'Next.js', 'React Native', 'TypeScript', 'Tailwind CSS']
  },
  {
    title: 'Backend & Bases de Datos',
    description: 'Lógica de negocio robusta, segura y preparada para alto tráfico.',
    icon: Database,
    iconClasses: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    items: ['Node.js', 'PostgreSQL', 'Supabase', 'MongoDB', 'Redis']
  },
  {
    title: 'Cloud, DevOps & IA',
    description: 'Despliegue automatizado, contenedores e integraciones inteligentes.',
    icon: Cpu,
    iconClasses: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    items: ['Docker', 'VPS Linux', 'n8n', 'Evolution API', 'HERE / Google Maps']
  }
]

const MARQUEE_TECHS = [
  'React 19',
  'Next.js 16',
  'TypeScript',
  'React Native',
  'Node.js',
  'PostgreSQL',
  'Supabase',
  'Redis',
  'Docker',
  'n8n Automation',
  'OpenAI / LLMs',
  'Evolution API',
  'HERE Maps',
  'Google Maps API',
  'Tailwind CSS'
]

const TechStackSection = () => {
  return (
    <section id="stack" className="py-20 lg:py-28 border-t border-slate-800/60 bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl reveal">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 font-semibold">
            {'// Arquitectura & Herramientas'}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Stack tecnológico moderno, probado en producción
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Seleccionamos tecnologías con alto soporte comunitario, escalabilidad comprobada y
            facilidad de mantenimiento a largo plazo.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {STACK_LAYERS.map((layer, idx) => {
            const Icon = layer.icon
            return (
              <div
                key={layer.title}
                className={`studio-card group rounded-2xl p-7 reveal reveal-delay-${idx + 1}`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`p-2.5 rounded-lg border transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${layer.iconClasses}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{layer.title}</h3>
                </div>
                <p className="text-sm text-slate-400 mb-5">{layer.description}</p>
                <div className="flex flex-wrap gap-2">
                  {layer.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700/80 text-slate-200 hover:border-blue-500/50 hover:text-white hover:-translate-y-0.5 transition-all"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Cinta continua de tecnologías (pausa al pasar el cursor) */}
        <div className="mt-12 overflow-hidden marquee-mask reveal">
          <div className="animate-marquee gap-3 py-1">
            {[...MARQUEE_TECHS, ...MARQUEE_TECHS].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="mx-1.5 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-800/90 bg-slate-900/60 text-xs font-mono text-slate-400 whitespace-nowrap hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/70" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechStackSection
