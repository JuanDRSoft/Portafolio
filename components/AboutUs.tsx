'use client'

import Hero from './Hero'
import Experience from './Experience'
import { useVisibleSections } from '@/hooks/useVisibleSections'

export default function AboutUs() {
  const visibleSections = useVisibleSections()

  return (
    <main className="min-h-screen bg-[#070B14] text-[#F8FAFC]">
      {/* Hero Section */}
      <Hero />

      {/* Experience Section */}
      <Experience visibleSections={visibleSections} />
    </main>
  )
}
