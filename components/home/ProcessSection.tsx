const STEPS = [
  {
    number: '01',
    badgeClasses: 'bg-blue-600/20 border-blue-500/40 text-blue-400',
    title: 'Diagnóstico y Alcance',
    description:
      'Analizamos tus objetivos de negocio, definimos funcionalidades críticas (MVP o fase) y establecemos tiempos y costos claros.'
  },
  {
    number: '02',
    badgeClasses: 'bg-cyan-600/20 border-cyan-500/40 text-cyan-400',
    title: 'Arquitectura y UX/UI',
    description:
      'Diseñamos el modelo de base de datos, flujos de usuario e interfaces modernas antes de iniciar la construcción intensiva.'
  },
  {
    number: '03',
    badgeClasses: 'bg-indigo-600/20 border-indigo-500/40 text-indigo-400',
    title: 'Desarrollo por Sprints',
    description:
      'Construcción iterativa con despliegues semanales en ambiente de pruebas para que valides avances reales desde la primera semana.'
  },
  {
    number: '04',
    badgeClasses: 'bg-emerald-600/20 border-emerald-500/40 text-emerald-400',
    title: 'Despliegue VPS & Soporte',
    description:
      'Configuramos servidores cloud, contenedores Docker, dominios SSL, monitoreo y te acompañamos en la evolución del producto.'
  }
]

const ProcessSection = () => {
  return (
    <section id="proceso" className="py-20 lg:py-28 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl reveal">
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400 font-semibold">
            {'// Metodología de Ejecución'}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            De la idea a producción con visibilidad total en cada etapa.
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Eliminamos la incertidumbre típica del desarrollo de software mediante entregas
            semanales verificables y comunicación directa con ingeniería.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Línea conectora luminosa en escritorio */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute top-11 left-12 right-12 h-px bg-gradient-to-r from-blue-500/40 via-cyan-400/40 to-emerald-400/40"
          />

          {STEPS.map((step, idx) => (
            <div
              key={step.number}
              className={`studio-card group rounded-2xl p-6 relative reveal reveal-delay-${idx + 1}`}
            >
              <div
                className={`w-11 h-11 rounded-xl border flex items-center justify-center font-mono font-bold mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5 ${step.badgeClasses}`}
              >
                {step.number}
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
