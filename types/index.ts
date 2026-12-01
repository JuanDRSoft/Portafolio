/* eslint-disable @typescript-eslint/no-explicit-any */
export type ProjectCategory = 'saas' | 'logistics' | 'mobile' | 'ai'

export interface Project {
  name: string
  description: string
  skills: string[]
  images: any[]
  categories?: ProjectCategory[]
  categoryLabel?: string
}

export interface Experience {
  role: string
  company: string
  period: string
  description: string
  icon: any
}

export interface VisibleSections {
  experiencia?: boolean
  proyectos?: boolean
  skills?: boolean
  testimonios?: boolean
  contacto?: boolean
}

export interface Testimonial {
  name: string
  role: string
  content: string
  avatar: string
}

export interface Skill {
  name: string
  level: number
}
