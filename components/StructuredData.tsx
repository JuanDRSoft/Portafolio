import { experiences } from '@/data/experience'
import { projects } from '@/data/projects'
import { testimonials } from '@/data/testimonials'
import { SITE_CONFIG, SITE_URL } from '@/lib/seo'

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

export function HomeStructuredData() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_CONFIG.brandFullName,
        alternateName: [SITE_CONFIG.brandName, SITE_CONFIG.founderName],
        description:
          'Estudio de ingeniería y desarrollo de software a medida en Colombia. Plataformas SaaS, aplicaciones móviles, logística con mapas y automatizaciones con IA.',
        inLanguage: 'es-CO',
        publisher: { '@id': `${SITE_URL}/#organization` }
      },
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': `${SITE_URL}/#organization`,
        name: SITE_CONFIG.brandName,
        alternateName: [SITE_CONFIG.brandFullName, 'JuanDR Soft'],
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`
        },
        image: `${SITE_URL}/opengraph-image`,
        description:
          'Estudio de desarrollo de software en Colombia fundado por Juan Diego Ríos Sáenz. Especialistas en plataformas SaaS, aplicaciones web y móviles, sistemas de mapas y automatización con inteligencia artificial.',
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phone,
        founder: { '@id': `${SITE_URL}/#person` },
        address: {
          '@type': 'PostalAddress',
          addressLocality: SITE_CONFIG.city,
          addressRegion: SITE_CONFIG.region,
          addressCountry: SITE_CONFIG.countryCode
        },
        areaServed: [
          { '@type': 'Country', name: 'Colombia' },
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'Canada' },
          { '@type': 'Continent', name: 'Europe' },
          { '@type': 'Place', name: 'Latin America' }
        ],
        sameAs: [...SITE_CONFIG.sameAsOrganization],
        knowsAbout: [
          'Desarrollo de software a medida en Colombia',
          'Plataformas SaaS',
          'React',
          'Next.js',
          'React Native',
          'TypeScript',
          'Node.js',
          'PostgreSQL',
          'Automatización con IA',
          'n8n',
          'HERE Maps',
          'Google Maps API',
          'Logística y rastreo satelital'
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Servicios de Desarrollo de Software',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Plataformas SaaS y Web Apps a Medida',
                areaServed: 'Colombia y Global'
              }
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Apps Móviles Multiplataforma iOS y Android',
                areaServed: 'Colombia y Global'
              }
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Automatización e Inteligencia Artificial (n8n, WhatsApp, LLMs)',
                areaServed: 'Colombia y Global'
              }
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Sistemas de Logística, Mapas y Rastreo GPS',
                areaServed: 'Colombia y Global'
              }
            }
          ]
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '5.0',
          bestRating: '5',
          worstRating: '1',
          reviewCount: testimonials.length
        },
        review: testimonials.map((item) => ({
          '@type': 'Review',
          author: {
            '@type': 'Person',
            name: item.name
          },
          reviewRating: {
            '@type': 'Rating',
            ratingValue: '5',
            bestRating: '5'
          },
          reviewBody: item.content
        }))
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: SITE_CONFIG.founderName,
        alternateName: [SITE_CONFIG.founderNameAscii, SITE_CONFIG.brandName],
        url: `${SITE_URL}/about-us`,
        image: `${SITE_URL}/profile.jpg`,
        jobTitle: 'Founder & Lead Software Architect · Desarrollador de Software Full-Stack',
        description:
          'Ingeniero y desarrollador de software Full-Stack en Colombia, fundador de JuanDRSoft, con experiencia en Celuweb, SOLUTIO, JThreeAgency y proyectos internacionales en Fiverr.',
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phone,
        worksFor: { '@id': `${SITE_URL}/#organization` },
        homeLocation: {
          '@type': 'Place',
          name: `${SITE_CONFIG.city}, ${SITE_CONFIG.region}, ${SITE_CONFIG.country}`
        },
        nationality: {
          '@type': 'Country',
          name: 'Colombia'
        },
        sameAs: [...SITE_CONFIG.sameAsPerson],
        knowsLanguage: ['es', 'en'],
        knowsAbout: [
          'Desarrollo de Software',
          'Arquitectura Full-Stack',
          'React',
          'Next.js',
          'React Native',
          'Node.js',
          'TypeScript',
          'PostgreSQL',
          'Automatización con IA',
          'HERE Maps',
          'Google Maps'
        ]
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: 'JuanDRSoft | Desarrollo de Software en Colombia · Juan Diego Ríos Sáenz',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'es-CO'
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#portfolio`,
        name: 'Casos de Éxito y Proyectos de Software de JuanDRSoft',
        itemListElement: projects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: project.name,
            description: project.description,
            applicationCategory: project.categoryLabel || 'BusinessApplication',
            operatingSystem: 'Web, iOS, Android',
            creator: { '@id': `${SITE_URL}/#organization` },
            author: { '@id': `${SITE_URL}/#person` },
            keywords: project.skills.join(', ')
          }
        }))
      }
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  )
}

export function AboutStructuredData() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/about-us#profilepage`,
        url: `${SITE_URL}/about-us`,
        name: `Sobre ${SITE_CONFIG.founderName} | Fundador de ${SITE_CONFIG.brandName}`,
        description:
          'Perfil profesional y experiencia laboral de Juan Diego Ríos Sáenz, desarrollador de software en Colombia y fundador de JuanDRSoft. Trayectoria en Celuweb, SOLUTIO, JThreeAgency y Fiverr.',
        inLanguage: 'es-CO',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#person` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: SITE_URL
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'About Us · Juan Diego Ríos Sáenz',
            item: `${SITE_URL}/about-us`
          }
        ]
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: SITE_CONFIG.founderName,
        alternateName: [SITE_CONFIG.founderNameAscii, SITE_CONFIG.brandName],
        url: `${SITE_URL}/about-us`,
        image: `${SITE_URL}/profile.jpg`,
        jobTitle: 'Software Developer · Founder & Lead Software Architect en JuanDRSoft',
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phone,
        sameAs: [...SITE_CONFIG.sameAsPerson],
        address: {
          '@type': 'PostalAddress',
          addressLocality: SITE_CONFIG.city,
          addressRegion: SITE_CONFIG.region,
          addressCountry: SITE_CONFIG.countryCode
        },
        worksFor: [
          { '@id': `${SITE_URL}/#organization` },
          ...experiences.map((exp) => ({
            '@type': 'OrganizationRole',
            roleName: exp.role,
            description: stripHtml(exp.description),
            worksFor: {
              '@type': 'Organization',
              name: exp.company
            }
          }))
        ]
      }
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  )
}
