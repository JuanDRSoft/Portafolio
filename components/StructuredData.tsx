import { experiences } from '@/data/experience'
import { projects } from '@/data/projects'
import { testimonials } from '@/data/testimonials'
import { getAvailableTools } from '@/data/tools'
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

export function ToolsHubStructuredData() {
  const availableTools = getAvailableTools()
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/herramientas#collectionpage`,
        url: `${SITE_URL}/herramientas`,
        name: `Herramientas Gratuitas Online | ${SITE_CONFIG.brandName}`,
        description:
          'Colección de herramientas web gratuitas para empresas y freelancers construidas por JuanDRSoft.',
        inLanguage: 'es-CO',
        isPartOf: { '@id': `${SITE_URL}/#website` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Herramientas',
            item: `${SITE_URL}/herramientas`
          }
        ]
      },
      {
        '@type': 'ItemList',
        name: 'Herramientas Gratuitas de JuanDRSoft',
        itemListElement: availableTools.map((tool, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'WebApplication',
            name: tool.title,
            description: tool.description,
            url: `${SITE_URL}/herramientas/${tool.slug}`,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'COP'
            }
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

export function CotizadorStructuredData() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${SITE_URL}/herramientas/cotizador#webapp`,
        name: 'Cotizador Profesional en PDF Gratis',
        url: `${SITE_URL}/herramientas/cotizador`,
        description:
          'Herramienta web gratuita para crear cotizaciones profesionales en PDF con logo, cálculos de IVA y descuentos, envío por WhatsApp y enlace compartible sin registro.',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: 'es-CO',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'COP'
        },
        creator: { '@id': `${SITE_URL}/#organization` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Herramientas',
            item: `${SITE_URL}/herramientas`
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Cotizador en PDF',
            item: `${SITE_URL}/herramientas/cotizador`
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '¿Esta herramienta de cotizaciones es realmente gratuita?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Sí, es 100% gratuita y sin límites de cotizaciones ni marcas de agua obligatorias.'
            }
          },
          {
            '@type': 'Question',
            name: '¿Dónde se guardan mis datos y los de mis clientes?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Todo funciona directamente en tu navegador y se guarda de forma privada en localStorage; nunca enviamos tus cotizaciones a servidores externos.'
            }
          },
          {
            '@type': 'Question',
            name: '¿Cómo puedo enviarle la cotización a mi cliente?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Puedes descargar el archivo PDF profesional, enviarla directamente por WhatsApp con el resumen o copiar un enlace compartible.'
            }
          }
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

export function QrGeneratorStructuredData() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${SITE_URL}/herramientas/generador-qr#webapp`,
        name: 'Generador de Códigos QR de Marca Gratis',
        url: `${SITE_URL}/herramientas/generador-qr`,
        description:
          'Herramienta web gratuita para crear códigos QR estáticos sin vencimiento para enlaces web, WhatsApp directo, Wi-Fi, tarjetas de contacto vCard y correo con logo y colores personalizados en SVG vectorial y PNG HD.',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web',
        inLanguage: 'es-CO',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'COP'
        },
        creator: { '@id': `${SITE_URL}/#organization` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Herramientas',
            item: `${SITE_URL}/herramientas`
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Generador de Códigos QR',
            item: `${SITE_URL}/herramientas/generador-qr`
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '¿Los códigos QR generados aquí caducan o tienen límite de escaneos?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Son códigos QR estáticos directos: la información se codifica directamente en el patrón del QR sin intermediarios ni redirecciones de terceros. Funcionan para siempre y con escaneos ilimitados.'
            }
          },
          {
            '@type': 'Question',
            name: '¿Cuál es la diferencia entre descargar en SVG y PNG HD?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'El formato SVG es 100% vectorial y se puede escalar a cualquier tamaño impreso sin perder nitidez. El formato PNG HD (hasta 2048 px) es ideal para redes, WhatsApp, presentaciones y documentos.'
            }
          },
          {
            '@type': 'Question',
            name: '¿Si agrego el logo de mi empresa el QR seguirá funcionando bien?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Sí. Al subir un logo se activa automáticamente el nivel máximo de corrección de errores (Nivel H — 30%) y se reserva un margen limpio detrás del icono para asegurar la lectura en iOS y Android.'
            }
          }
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

export function CuentaCobroStructuredData() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${SITE_URL}/herramientas/cuenta-de-cobro#webapp`,
        name: 'Generador de Cuentas de Cobro Gratis en PDF (Colombia)',
        url: `${SITE_URL}/herramientas/cuenta-de-cobro`,
        description:
          'Herramienta web gratuita para crear cuentas de cobro en PDF adaptadas a Colombia para personas naturales y freelancers, con valor automático en letras, firma digital, datos bancarios y declaración de no responsable de IVA.',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Web',
        inLanguage: 'es-CO',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'COP'
        },
        creator: { '@id': `${SITE_URL}/#organization` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Herramientas',
            item: `${SITE_URL}/herramientas`
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Generador de Cuentas de Cobro',
            item: `${SITE_URL}/herramientas/cuenta-de-cobro`
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '¿Quién puede emitir una cuenta de cobro en Colombia?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Las personas naturales que prestan servicios independientes y no están obligadas a facturar electrónicamente (no responsables de IVA según el Art. 437 del Estatuto Tributario) pueden emitir cuentas de cobro para formalizar el pago ante sus clientes.'
            }
          },
          {
            '@type': 'Question',
            name: '¿El valor en letras se calcula automáticamente?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Sí. El generador convierte automáticamente el valor neto a pagar a letras en español tanto en la vista previa como en el PDF descargado.'
            }
          },
          {
            '@type': 'Question',
            name: '¿Se guardan mis datos bancarios y mi firma para no llenarlos cada mes?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Sí, se guardan de forma privada únicamente en el almacenamiento local de tu navegador sin enviarlos a servidores externos.'
            }
          }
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

export function RoiCalculatorStructuredData() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${SITE_URL}/herramientas/calculadora-roi-automatizacion#webapp`,
        name: 'Calculadora de ROI para Automatización e IA',
        url: `${SITE_URL}/herramientas/calculadora-roi-automatizacion`,
        description:
          'Calculadora interactiva gratuita para estimar el ahorro mensual y anual, horas operativas liberadas, tiempo de recuperación (Payback) y proyección a 12 y 36 meses de proyectos de automatización con software e Inteligencia Artificial, con reporte ejecutivo descargable en PDF.',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: 'es-CO',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'COP'
        },
        creator: { '@id': `${SITE_URL}/#organization` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Herramientas',
            item: `${SITE_URL}/herramientas`
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Calculadora de ROI para Automatización e IA',
            item: `${SITE_URL}/herramientas/calculadora-roi-automatizacion`
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '¿Cómo se calcula el ROI de un proyecto de automatización e IA?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Se compara el ahorro bruto anual (horas liberadas multiplicadas por su costo por hora, más reducción de costos por errores o reprocesos) frente a la inversión inicial más 12 meses de costo operativo.'
            }
          },
          {
            '@type': 'Question',
            name: '¿Qué significa el Payback o tiempo de recuperación?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Es la cantidad de meses que tarda en recuperarse el 100% de la inversión inicial gracias al ahorro neto mensual generado por la automatización.'
            }
          },
          {
            '@type': 'Question',
            name: '¿Puedo presentar este resultado a gerencia o socios?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Sí. La herramienta permite descargar un reporte ejecutivo en PDF con KPIs, supuestos del cálculo y proyección de flujo de caja a 12 meses.'
            }
          }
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

export function BarcodeGeneratorStructuredData() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${SITE_URL}/herramientas/generador-codigo-barras#webapp`,
        name: 'Generador de Códigos de Barras Gratis Online',
        url: `${SITE_URL}/herramientas/generador-codigo-barras`,
        description:
          'Herramienta web gratuita para generar códigos de barras en SVG vectorial y PNG HD compatibles con Code 128, EAN-13, EAN-8, UPC-A, Code 39, ITF-14 y Codabar, con dígito de control automático y hoja de etiquetas por lotes.',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web',
        inLanguage: 'es-CO',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'COP'
        },
        creator: { '@id': `${SITE_URL}/#organization` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Herramientas',
            item: `${SITE_URL}/herramientas`
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Generador de Códigos de Barras',
            item: `${SITE_URL}/herramientas/generador-codigo-barras`
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '¿Qué formato de código de barras debo elegir para mis productos?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Para inventario interno, bodegas y SKUs propios usa Code 128. Para retail y supermercados en Colombia y LATAM usa EAN-13, para cajas master ITF-14 y para comercio en Estados Unidos UPC-A.'
            }
          },
          {
            '@type': 'Question',
            name: '¿El generador calcula automáticamente el dígito de control en EAN-13 y UPC?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Sí. Al ingresar 12 dígitos en EAN-13, 11 en UPC-A, 7 en EAN-8 o 13 en ITF-14, se calcula y añade automáticamente el dígito verificador exacto según GS1.'
            }
          },
          {
            '@type': 'Question',
            name: '¿Sirven estos códigos para impresoras térmicas de etiquetas y lectores láser?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Sí. Al descargar en SVG vectorial o PNG en alta escala con barras negras sobre fondo blanco son 100% compatibles con impresoras térmicas y lectores láser o móviles.'
            }
          }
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

export function IvaCalculatorStructuredData() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${SITE_URL}/herramientas/calculadora-iva#webapp`,
        name: 'Calculadora de IVA Colombia y LATAM Gratis',
        url: `${SITE_URL}/herramientas/calculadora-iva`,
        description:
          'Calculadora gratuita de IVA en línea para sumar o extraer el IVA del 19%, 5% u otra tarifa, calcular la base gravable exacta y simular ReteFuente y ReteIVA en Colombia.',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Web',
        inLanguage: 'es-CO',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'COP'
        },
        creator: { '@id': `${SITE_URL}/#organization` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Herramientas',
            item: `${SITE_URL}/herramientas`
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Calculadora de IVA',
            item: `${SITE_URL}/herramientas/calculadora-iva`
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '¿Cómo sacar o quitar el IVA del 19% a un precio en Colombia?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Si el precio ya incluye IVA del 19%, divide el total entre 1,19 para obtener la base gravable sin IVA y resta la base al total para conocer el valor exacto del IVA.'
            }
          },
          {
            '@type': 'Question',
            name: '¿Cómo sumar el IVA del 19% o del 5% a un valor base?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Multiplica el valor base por 0,19 (o 0,05) para calcular el IVA, o multiplica directamente el valor base por 1,19 (o 1,05) para obtener el total con IVA incluido.'
            }
          },
          {
            '@type': 'Question',
            name: '¿Cuál es la diferencia entre ReteFuente y ReteIVA en Colombia?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'La Retención en la fuente se calcula sobre la base gravable sin IVA, mientras que el ReteIVA se calcula sobre el valor del IVA (comúnmente el 15% del IVA).'
            }
          }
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
