import { Bot, CheckCircle2, LayoutDashboard, MapPinned, Smartphone } from 'lucide-react'

const SERVICES = [
  {
    code: '01 / CORE',
    title: 'Plataformas SaaS y Web Apps a Medida',
    description:
      'Construimos productos digitales desde cero (MVP) o modernizamos sistemas empresariales complejos con arquitectura multi-tenant lista para crecer.',
    icon: LayoutDashboard,
    iconClasses: 'bg-blue-500/10 border-blue-500/25 text-blue-400',
    features: [
      'Paneles administrativos, analítica y roles de usuario',
      'Integración de pasarelas de pago y suscripciones',
      'APIs REST/GraphQL de alta velocidad y bases SQL/NoSQL'
    ],
    tags: ['Next.js', 'React', 'Node.js', 'PostgreSQL']
  },
  {
    code: '02 / MOBILE',
    title: 'Apps Móviles Multiplataforma',
    description:
      'Aplicaciones fluidas para iOS y Android con experiencia nativa, diseñadas tanto para clientes finales como para equipos operativos en campo.',
    icon: Smartphone,
    iconClasses: 'bg-cyan-500/10 border-cyan-500/25 text-cyan-400',
    features: [
      'Base de código unificada para iOS y Android',
      'Geolocalización en vivo y notificaciones push',
      'Sincronización offline/cloud y publicación en tiendas'
    ],
    tags: ['React Native', 'TypeScript', 'Firebase', 'iOS / Android']
  },
  {
    code: '03 / AI & OPS',
    title: 'Automatización e Inteligencia Artificial',
    description:
      'Eliminamos cuellos de botella manuales conectando tus herramientas internas con flujos automatizados y modelos de lenguaje aplicados al negocio.',
    icon: Bot,
    iconClasses: 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400',
    features: [
      'Agentes y recordatorios automatizados en WhatsApp',
      'Extracción inteligente de datos y reportes con IA',
      'Orquestación de CRMs, webhooks y APIs empresariales'
    ],
    tags: ['n8n', 'OpenAI / LLMs', 'Evolution API', 'Webhooks']
  },
  {
    code: '04 / GEO & LOGISTICS',
    title: 'Sistemas de Logística, Mapas y Rastreo',
    description:
      'Ingeniería geoespacial especializada para empresas con flotas, entregas de última milla, censo comercial o monitoreo operativo en tiempo real.',
    icon: MapPinned,
    iconClasses: 'bg-sky-500/10 border-sky-500/25 text-sky-400',
    features: [
      'Rastreo GPS en vivo, geocercas y alertas de desvío',
      'Optimización de rutas y cobertura comercial en mapa',
      'Dashboards de productividad de fuerza de ventas'
    ],
    tags: ['HERE Maps', 'Google Maps API', 'WebSockets', 'PostGIS']
  }
]

const ServicesSection = () => {
  return (
    <section id="servicios" className="py-20 lg:py-28 border-t border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl reveal">
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400 font-semibold">
            {'// Capacidades del Estudio'}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Soluciones de ingeniería diseñadas para lanzar, automatizar y escalar.
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            No vendemos horas sueltas de programación: asumimos la arquitectura completa de tu
            producto digital con enfoque en rendimiento, seguridad y retorno operativo.
          </p>
        </div>

        {/* Grid 4 Tarjetas de Servicio */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon
            const delayClass = `reveal-delay-${idx + 1}`
            return (
              <div
                key={service.code}
                className={`studio-card group rounded-2xl p-7 sm:p-8 flex flex-col justify-between reveal ${delayClass}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${service.iconClasses}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs text-slate-500 group-hover:text-cyan-400 transition-colors font-semibold">
                      {service.code}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">{service.title}</h3>
                  <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 pt-5 border-t border-slate-800/80 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-800/90 text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
