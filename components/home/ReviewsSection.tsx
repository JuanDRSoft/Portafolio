import { testimonials } from '@/data/testimonials'
import { ExternalLink } from 'lucide-react'

const AVATAR_STYLES = [
  'bg-blue-600/20 border-blue-500/30 text-blue-300',
  'bg-cyan-600/20 border-cyan-500/30 text-cyan-300',
  'bg-indigo-600/20 border-indigo-500/30 text-indigo-300',
  'bg-emerald-600/20 border-emerald-500/30 text-emerald-300',
  'bg-sky-600/20 border-sky-500/30 text-sky-300',
  'bg-violet-600/20 border-violet-500/30 text-violet-300'
]

const FIVERR_URL = 'https://es.fiverr.com/juandiegoriossa'

const ReviewsSection = () => {
  return (
    <section id="resenas" className="py-20 lg:py-28 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 reveal">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-blue-400 font-semibold">
              {'// Clientes Verificados'}
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Respaldado por fundadores y equipos internacionales
            </h2>
          </div>
          <a
            href={FIVERR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 hover:bg-amber-500/15 transition-colors text-sm font-medium"
          >
            <span>★★★★★</span>
            <span>5.0 / 5.0 en Fiverr</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={testimonial.name}
              className={`studio-card rounded-2xl p-7 flex flex-col justify-between reveal reveal-delay-${(idx % 3) + 1}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-amber-400 text-sm tracking-wider">★★★★★</span>
                  <span className="font-mono text-xs text-slate-400 px-2.5 py-1 rounded bg-slate-900 border border-slate-800">
                    {testimonial.role}
                  </span>
                </div>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-full border flex items-center justify-center font-mono text-xs font-bold ${
                    AVATAR_STYLES[idx % AVATAR_STYLES.length]
                  }`}
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{testimonial.name}</div>
                  <div className="text-xs text-slate-400">Cliente Verificado · Fiverr</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center reveal">
          <a
            href={FIVERR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl border border-slate-700/80 bg-slate-900/70 hover:bg-slate-800/80 hover:border-blue-500/40 text-slate-200 hover:text-white font-semibold text-sm sm:text-base transition-all"
          >
            <span>Ver más testimonios en Fiverr</span>
            <ExternalLink className="w-4 h-4 text-cyan-400" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default ReviewsSection
