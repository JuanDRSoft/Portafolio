'use client'

import { useEffect } from 'react'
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
      { threshold: 0.1 }
    )

    revealElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <main className="min-h-screen bg-[#070B14] text-[#F8FAFC]">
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
