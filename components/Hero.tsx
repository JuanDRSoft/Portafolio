import { ArrowRight, Github, Layers, Linkedin, Mail } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import PROFILE from '../public/profile.jpeg'

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-20 overflow-hidden"
    >
      {/* Fondos ambientales y cuadrícula */}
      <div className="absolute inset-0 bg-tech-grid pointer-events-none" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] bg-blue-600/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-36 right-10 w-[340px] h-[340px] bg-cyan-500/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge superior */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs sm:text-sm font-medium mb-8 opacity-0 animate-fadeIn">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
          </span>
          <span>Sobre Nosotros · Juan Diego Ríos Sáenz</span>
        </div>

        {/* Foto de perfil */}
        <div className="w-36 h-36 mx-auto mb-8 p-1 rounded-full bg-gradient-to-br from-blue-500 via-cyan-400 to-blue-600 shadow-xl shadow-blue-600/25 opacity-0 animate-fadeIn">
          <Image
            src={PROFILE}
            alt="Juan Diego Ríos Sáenz — Desarrollador de Software y fundador de JuanDRSoft en Colombia"
            width={144}
            height={144}
            priority
            className="w-full h-full object-cover rounded-full border-2 border-[#070B14]"
          />
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.12] mb-4 opacity-0 animate-fadeInUp delay-200">
          Juan Diego{' '}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            Ríos Sáenz
          </span>
        </h1>

        <p className="font-mono text-sm sm:text-base uppercase tracking-widest text-cyan-400 mb-5 opacity-0 animate-fadeInUp delay-200">
          Software Developer · Fundador de JuanDRSoft Colombia
        </p>

        <p className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-400 leading-relaxed mb-10 opacity-0 animate-fadeInUp delay-300">
          Especializado en desarrollo web, aplicaciones modernas y soluciones a la medida
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fadeInUp delay-400">
          <Link
            href="/#cotizar"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold text-base shadow-xl shadow-blue-600/25 transition-all active:scale-95"
          >
            <span>Contáctame</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/#casos"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl border border-slate-700/80 bg-slate-900/70 hover:bg-slate-800/80 text-slate-200 hover:text-white font-semibold text-base transition-all"
          >
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>Ver Proyectos</span>
          </Link>
        </div>

        <div className="flex gap-4 justify-center mt-12 opacity-0 animate-fadeInUp delay-500">
          <a
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            href="https://github.com/JuanDRSoft"
            className="p-3 rounded-xl border border-slate-800 bg-slate-900/70 text-slate-400 hover:text-white hover:border-blue-500/40 hover:bg-slate-800/80 transition-all"
          >
            <Github size={22} />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            href="https://www.linkedin.com/in/juan-diego-rios-saenz/"
            className="p-3 rounded-xl border border-slate-800 bg-slate-900/70 text-slate-400 hover:text-white hover:border-blue-500/40 hover:bg-slate-800/80 transition-all"
          >
            <Linkedin size={22} />
          </a>
          <a
            aria-label="Correo electrónico"
            href="mailto:juandrsoft@gmail.com"
            className="p-3 rounded-xl border border-slate-800 bg-slate-900/70 text-slate-400 hover:text-white hover:border-blue-500/40 hover:bg-slate-800/80 transition-all"
          >
            <Mail size={22} />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
