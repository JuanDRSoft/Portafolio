export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://juandrsoft.com'
).replace(/\/$/, '')

export const SITE_CONFIG = {
  brandName: 'JuanDRSoft',
  brandFullName: 'JuanDRSoft Software Studio',
  founderName: 'Juan Diego Ríos Sáenz',
  founderNameAscii: 'Juan Diego Rios Saenz',
  email: 'juandrsoft@gmail.com',
  phone: '+573145873108',
  phoneDisplay: '+57 314 587 3108',
  city: 'Armenia',
  region: 'Quindío',
  country: 'Colombia',
  countryCode: 'CO',
  locale: 'es_CO',
  sameAsOrganization: [
    'https://www.linkedin.com/company/juandrsoft',
    'https://github.com/JuanDRSoft',
    'https://es.fiverr.com/juandiegoriossa'
  ],
  sameAsPerson: [
    'https://www.linkedin.com/in/juan-diego-rios-saenz/',
    'https://github.com/JuanDRSoft',
    'https://es.fiverr.com/juandiegoriossa'
  ],
  associatedEntities: [
    'Celuweb',
    'Celuweb 2.0',
    'SOLUTIO',
    'JThreeAgency',
    'Fiverr',
    'Proclinica',
    'GLE Smartsales',
    'Tumbust',
    'Gol Manager',
    'App de Recaudos',
    'Nbases'
  ]
} as const

export const SEO_KEYWORDS = [
  'Juan Diego Ríos Sáenz',
  'Juan Diego Rios Saenz',
  'JuanDRSoft',
  'JuanDRSoft Colombia',
  'JuanDRSoft Software Studio',
  'desarrollo de software en Colombia',
  'empresa de desarrollo de software Colombia',
  'desarrollo de software a medida Colombia',
  'desarrollador de software en Colombia',
  'ingeniero de software Colombia',
  'desarrollo de software Armenia Quindío',
  'estudio de software Colombia',
  'desarrollo de plataformas SaaS Colombia',
  'desarrollo de aplicaciones móviles Colombia',
  'automatización con IA Colombia',
  'automatización WhatsApp n8n Colombia',
  'desarrollo web React Next.js Colombia',
  'Celuweb',
  'Celuweb 2.0',
  'SOLUTIO',
  'JThreeAgency',
  'Proclinica',
  'GLE Smartsales',
  'Tumbust',
  'Gol Manager',
  'Nbases'
]
