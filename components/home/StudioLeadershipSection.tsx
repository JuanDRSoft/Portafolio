import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const StudioLeadershipSection = () => {
  return (
    <section className="py-16 lg:py-24 border-t border-slate-800/60 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="studio-card rounded-3xl p-8 sm:p-10 lg:p-12 border border-blue-500/20 bg-gradient-to-br from-slate-900/90 via-[#0b1324] to-blue-950/30 reveal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 font-semibold">
                {'// Sobre el Estudio'}
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                Agilidad de estudio boutique con rigor de ingeniería empresarial desde Colombia.
              </h2>
              <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                Liderado por <strong className="text-white">Juan Diego Ríos Sáenz</strong>{' '}
                (Ingeniero de Software &amp; Arquitecto Full-Stack),{' '}
                <strong className="text-blue-400">JuanDRSoft</strong> nace en Colombia para ofrecer
                a empresas y fundadores acceso directo a desarrollo de software senior sin la
                burocracia ni los sobrecostos de las agencias tradicionales.
              </p>
              <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
                Combinamos experiencia probada construyendo sistemas de alta demanda en logística y
                rastreo satelital (<span className="text-slate-200">Celuweb</span>), plataformas
                jurídicas (<span className="text-slate-200">SOLUTIO</span>), comercio digital (
                <span className="text-slate-200">JThreeAgency</span>,{' '}
                <span className="text-slate-200">Tumbust</span>) y soluciones SaaS y de IA (
                <span className="text-slate-200">Proclinica</span>,{' '}
                <span className="text-slate-200">Balto</span>,{' '}
                <span className="text-slate-200">Gol Manager</span>,{' '}
                <span className="text-slate-200">Nbases</span>) para clientes en Colombia, Estados
                Unidos, Canadá, Europa y Latinoamérica.
              </p>
              <div className="mt-5">
                <Link
                  href="/about-us"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <span>Conoce la trayectoria completa de Juan Diego Ríos Sáenz</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-blue-500/40 transition-colors">
                <div className="text-xs font-mono text-slate-400">DIRECCIÓN TÉCNICA</div>
                <div className="text-base font-bold text-white mt-0.5">Juan Diego Ríos Sáenz</div>
                <div className="text-xs text-blue-400 mt-0.5">
                  Founder &amp; Lead Software Architect
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-emerald-500/40 transition-colors flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono text-slate-400">UBICACIÓN &amp; COBERTURA</div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    Armenia, Colombia · Remoto Global
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  Disponible
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StudioLeadershipSection
