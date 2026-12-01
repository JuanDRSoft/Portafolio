import { experiences } from '@/data/experience'
import { VisibleSections } from '@/types'
import { Briefcase } from 'lucide-react'
import Image from 'next/image'

const Experience = ({ visibleSections }: { visibleSections: VisibleSections }) => {
  return (
    <section
      id="experiencia"
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-slate-950/40"
    >
      <div className="max-w-5xl mx-auto">
        <div
          className={`mb-16 opacity-0 ${visibleSections.experiencia ? 'animate-fadeInUp' : ''}`}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 font-semibold">
            {'// Trayectoria Profesional'}
          </span>
          <div className="flex items-center gap-4 mt-3">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400 shrink-0">
              <Briefcase className="w-6 h-6" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Experiencia
            </h2>
          </div>
        </div>

        <div className="relative">
          {/* Línea vertical de la timeline */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/60 via-cyan-500/40 to-slate-800 hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className={`relative md:pl-20 opacity-0 ${
                  visibleSections.experiencia ? 'animate-slideInLeft' : ''
                }`}
                style={{ animationDelay: `${idx * 0.15 + 0.2}s` }}
              >
                {/* Punto de la timeline (Desktop) */}
                <div className="absolute left-0 top-6 overflow-hidden w-12 h-12 bg-slate-900 rounded-full border-2 border-blue-500/40 shadow-lg shadow-blue-600/20 z-10 hidden md:flex items-center justify-center">
                  <Image
                    src={exp.icon}
                    alt={`Logo de ${exp.company} — Experiencia de Juan Diego Ríos Sáenz`}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Contenido de la experiencia */}
                <div className="studio-card p-6 sm:p-8 rounded-2xl">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      {/* Icono de empresa en móvil */}
                      <div className="md:hidden overflow-hidden w-10 h-10 bg-slate-900 rounded-full border border-blue-500/40 shrink-0">
                        <Image
                          src={exp.icon}
                          alt={`Logo de ${exp.company} — Experiencia de Juan Diego Ríos Sáenz`}
                          width={40}
                          height={40}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/25">
                        {exp.period}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-slate-500 font-semibold">
                      {String(idx + 1).padStart(2, '0')} / {exp.company.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">{exp.role}</h3>
                  <p className="font-mono text-sm text-cyan-400 font-medium mb-5">{exp.company}</p>

                  <div
                    className="text-slate-300 text-sm sm:text-base leading-relaxed [&_strong]:text-white [&_strong]:font-semibold [&_ul]:space-y-2 [&_li]:text-slate-300"
                    dangerouslySetInnerHTML={{ __html: exp.description }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
