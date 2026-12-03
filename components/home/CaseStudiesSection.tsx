'use client'

import { projects } from '@/data/projects'
import { ProjectCategory } from '@/types'
import Image from 'next/image'
import { useState } from 'react'

type FilterId = 'all' | ProjectCategory

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: `Todos` },
  { id: 'saas', label: 'SaaS & Web' },
  { id: 'logistics', label: 'Logística & Mapas' },
  { id: 'mobile', label: 'Apps Móviles' },
  { id: 'ai', label: 'IA & Automatización' }
]

const CATEGORY_TEXT_COLORS: Record<ProjectCategory, string> = {
  saas: 'text-blue-400',
  logistics: 'text-cyan-400',
  mobile: 'text-emerald-400',
  ai: 'text-indigo-400'
}

const CaseStudiesSection = () => {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all')

  const filteredProjects =
    activeFilter === 'all'
        ? projects
        : projects.filter((project) => project.categories?.includes(activeFilter))

  return (
    <section id="casos" className="py-20 lg:py-28 border-t border-slate-800/60 bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 reveal">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 font-semibold">
              {'// Portafolio de Ingeniería'}
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Casos de éxito y productos en producción
            </h2>
            <p className="mt-3 text-slate-400 text-base sm:text-lg">
              Sistemas desarrollados para clientes empresariales y productos digitales operando con
              usuarios reales.
            </p>
          </div>

          {/* Filtros Interactivos */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${isSelected
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                      : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
                    }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Grid de Casos de Éxito */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, idx) => {
            const primaryCategory = project.categories?.[0] ?? 'saas'
            const categoryColor = CATEGORY_TEXT_COLORS[primaryCategory]

            return (
              <article
                key={`${activeFilter}-${project.name}`}
                style={{ animationDelay: `${idx * 65}ms` }}
                className="studio-card animate-card-pop rounded-2xl overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Imagen del proyecto */}
                  <div className="relative h-48 bg-slate-900 border-b border-slate-800/80 overflow-hidden">
                    <Image
                      src={project.images[0]}
                      alt={`${project.name} — proyecto de desarrollo de software por JuanDRSoft`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/75 via-transparent to-transparent" />
                  </div>

                  <div className="p-6">
                    {project.categoryLabel && (
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className={`font-mono text-xs font-medium ${categoryColor}`}>
                          {project.categoryLabel}
                        </span>
                      </div>
                    )}
                    <h3 className="text-xl font-bold text-white">{project.name}</h3>
                    <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                    {project.skills.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
            </article>
          )
          })}
        </div>
      </div>
    </section>
  )
}

export default CaseStudiesSection
