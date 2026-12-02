import { Project } from '@/types'
import GLE from '../public/projects/gle.png'
import PRO from '../public/projects/proclinica.png'
import TUMBUST from '../public/projects/tumbust.png'
import BYRON from '../public/projects/byron.png'
import GOL from '../public/projects/gol.png'
import CW from '../public/projects/cw.png'
import CW2 from '../public/projects/cw2.png'
import CW3 from '../public/projects/cw3.png'
import NBASES from '../public/projects/nbases.png'

export const projects: Project[] = [
  {
    name: 'Proclinica',
    description:
      'Colaboración en la construcción de este proyecto SaaS para el sector de la salud. Manejo de clientes, facturación y gestión de citas.',
    skills: ['React', 'Redux', 'Tailwind CSS', 'CSS', 'HTML', 'TypeScript'],
    images: [PRO],
    categories: ['saas'],
    categoryLabel: 'HealthTech · SaaS'
  },
  {
    name: 'GLE Smartsales',
    description:
      'Creación de aplicación web para GLE Smartsales, gestión comercial y estadísticas.',
    skills: [
      'React',
      'Tailwind CSS',
      'Redux',
      'CSS',
      'HTML',
      'TypeScript',
      'Docker',
      'Node.js',
      'PostgreSQL'
    ],
    images: [GLE],
    categories: ['saas'],
    categoryLabel: 'Software Empresarial · Web'
  },
  {
    name: 'Tumbust',
    description: 'Creación de un E-commerce de Tumbust en Suecia.',
    skills: ['php', 'WordPress', 'woocommerce', 'CSS', 'HTML'],
    images: [TUMBUST],
    categories: ['saas'],
    categoryLabel: 'E-Commerce · Web'
  },
  {
    name: 'Celuweb 2.0 Mapa de servicios',
    description: 'Creación de mapa para la gestión de servicios en tiempo real.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Here'],
    images: [CW],
    categories: ['logistics'],
    categoryLabel: 'Logística · Mapas'
  },
  {
    name: 'Celuweb 2.0 Mapa de entregas',
    description: 'Creación de mapa para la gestión de entregas, seguimiento y rastreo.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Here'],
    images: [CW2],
    categories: ['logistics'],
    categoryLabel: 'Logística · Rastreo'
  },
  {
    name: 'Celuweb 2.0 Mapa de censo',
    description: 'Creación de mapa para la gestión del censo de empresas en la base de datos.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Google Maps'],
    images: [CW3],
    categories: ['logistics'],
    categoryLabel: 'Geolocalización · Mapas'
  },
  {
    name: 'Gol Manager',
    description:
      'Creación de app web y apoyo en la app móvil para el manejo de equipos y escuelas de fútbol.',
    skills: ['React', 'React Native', 'Tailwind CSS', 'redux', 'CSS', 'HTML', 'TypeScript'],
    images: [GOL],
    categories: ['saas', 'mobile'],
    categoryLabel: 'Web & Mobile App'
  },
  {
    name: 'App de Recaudos',
    description: 'Creación de app móvil para la gestión de recaudos de dinero.',
    skills: ['React Native', 'Firebase', 'TypeScript'],
    images: [BYRON],
    categories: ['mobile'],
    categoryLabel: 'App Móvil · FinTech'
  },
  {
    name: 'Nbases Extensión para Google Chrome',
    description:
      'Creación de extensión para Google Chrome con scraping enviado a base de datos para procesar con IA y generar reportes de Airbnb.',
    skills: ['React', 'Next.js', 'Tailwind CSS'],
    images: [NBASES],
    categories: ['ai', 'saas'],
    categoryLabel: 'IA & Automatización'
  }
]
