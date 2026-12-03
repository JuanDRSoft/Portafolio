'use client'

import { useEffect, useRef } from 'react'
import StudioHero from './home/StudioHero'
import ServicesSection from './home/ServicesSection'
import CaseStudiesSection from './home/CaseStudiesSection'
import ProcessSection from './home/ProcessSection'
import TechStackSection from './home/TechStackSection'
import ReviewsSection from './home/ReviewsSection'
import StudioLeadershipSection from './home/StudioLeadershipSection'
import ToolsShowcaseSection from './home/ToolsShowcaseSection'
import QuoteSection from './home/QuoteSection'

export default function Portfolio() {
  const progressBarRef = useRef<HTMLDivElement | null>(null)
  const mainRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )

    revealElements.forEach((el) => observer.observe(el))

    // Barra sutil de progreso de lectura (sin re-renders de React)
    let rafId = 0
    const updateProgress = () => {
      rafId = 0
      const bar = progressBarRef.current
      if (!bar) return
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      bar.style.transform = `scaleX(${ratio})`
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    updateProgress()

    // Spotlight interactivo con el cursor sobre tarjetas .studio-card
    const mainEl = mainRef.current
    const onPointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null
      const card = target?.closest('.studio-card') as HTMLElement | null
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
      card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
    }

    mainEl?.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      mainEl?.removeEventListener('pointermove', onPointerMove)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <main ref={mainRef} className="min-h-screen bg-[#070B14] text-[#F8FAFC]">
      {/* Indicador sutil de progreso de lectura */}
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 z-[60] h-[2px] bg-transparent pointer-events-none"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-400 shadow-[0_0_10px_rgba(56,189,248,0.7)]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <StudioHero />
      <ServicesSection />
      <CaseStudiesSection />
      <ProcessSection />
      <TechStackSection />
      <ReviewsSection />
      <StudioLeadershipSection />
      <ToolsShowcaseSection />
      <QuoteSection />
    </main>
  )
}
