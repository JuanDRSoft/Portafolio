import { Experience } from '@/types'
import CELUWEB from '../public/companies/celuweb.jpeg'
import FIVERR from '../public/companies/fiverr.jpeg'
import SOLUTIO from '../public/companies/solutio.png'
import JTHREE from '../public/companies/jthreeagency.jpg'

export const experiences: Experience[] = [
  {
    role: 'Software Developer',
    company: 'Fiverr',
    period: 'dic 2022 - Actualidad',
    description: `<p>Como desarrollador de software freelance en Fiverr, trabajé en múltiples proyectos internacionales, desarrollando aplicaciones y soluciones personalizadas para diferentes clientes.</p>
<br/>
<p><strong>Principales logros y responsabilidades:</strong></p>
<br/>
<ul>
<li>- Desarrollo de aplicaciones web y móviles con React, Next.js, Node.js, HTML, CSS y JavaScript.</li>
<li>- Diseño y optimización de interfaces centradas en el usuario.</li>
<li>- Trabajo directo con clientes en distintos países, gestionando proyectos de principio a fin: análisis de requerimientos, desarrollo, entrega y soporte.</li>
<li>- Experiencia en la construcción de soluciones escalables que aportaron valor inmediato a negocios de distintos sectores.</li>
</ul>
`,
    icon: FIVERR
  },
  {
    role: 'Ingeniero de Desarrollo',
    company: 'Celuweb',
    period: 'ene 2024 - octubre 2025',
    description: `<p>En Celuweb participé en el desarrollo de una aplicación de movilidad, diseñada para optimizar y automatizar procesos de entrega, fuerza de ventas y rastreo.</p>
<br/>
<p><strong>Principales aportes y responsabilidades:</strong></p>
<br/>
<ul>
  <li>- Desarrollo de mapa para la aplicación usando React, heremap y typescript</li>
  <li>- Implementación de rutas inteligentes y optimizadas.</li>
  <li>- Diseño de interfaces intuitivas enfocadas en la experiencia del usuario.</li>
  <li>- Mejora de procesos de seguimiento y entrega.</li>
</ul>
`,
    icon: CELUWEB
  },
  {
    role: 'Software Developer',
    company: 'SOLUTIO',
    period: 'ago 2022 - dic 2022',
    description: `<p>En SOLUTIO participé en el desarrollo de una aplicación para la gestión de casos jurídicos, diseñada para optimizar y automatizar procesos legales utilizados por abogados y firmas jurídicas.</p>
<br/>
<p><strong>Principales aportes y responsabilidades:</strong></p>
<br/>
<ul>
<li>- Desarrollo de la aplicación utilizando React, Next.js, Node.js, HTML, CSS y JavaScript.</li>
<li>- Implementación de módulos de automatización para seguimiento de casos, gestión documental y recordatorios de plazos legales.</li>
<li>- Creación de funcionalidades que simplificaron el trabajo administrativo de abogados, mejorando la eficiencia y reduciendo tareas manuales.</li>
<li>- Colaboración en el diseño de interfaces intuitivas y fáciles de usar, enfocadas en las necesidades del sector jurídico.</li>
<li>- Contribución a un producto que permitió a los clientes gestionar procesos legales de forma más rápida, organizada y eficiente.</li>
</ul>`,
    icon: SOLUTIO
  },
  {
    role: 'Frontend Developer',
    company: 'JThreeAgency',
    period: 'oct 2021 - jul 2022',
    description: `<p>En JThreeAgency me dediqué al desarrollo de sitios web comerciales para diferentes empresas del país, principalmente enfocadas en el comercio local y negocios en crecimiento.</p>
<br/>
<p><strong> Principales aportes y responsabilidades:</strong></p>
<br/>
<ul>
<li>- Creación de páginas web modernas y optimizadas con WordPress y desarrollo a medida utilizando React, HTML, CSS y JavaScript.</li>
<li>- Desarrollo de tiendas en línea y páginas corporativas, garantizando un diseño responsivo y una experiencia de usuario fluida.</li>
<li>- Implementación de personalización en WordPress para adaptarse a las necesidades específicas de cada cliente.</li>
<li>- Colaboración directa con los comercios para reflejar su identidad de marca y potenciar su presencia digital.</li>
<li>- Apoyo en la digitalización de empresas locales, contribuyendo a mejorar su visibilidad y alcance en el mercado.</li>
</ul>`,
    icon: JTHREE
  }
]
