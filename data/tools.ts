import { ToolItem } from '@/types/tools'

export const TOOLS: ToolItem[] = [
  {
    slug: 'cotizador',
    title: 'Cotizador Profesional en PDF',
    shortTitle: 'Cotizador PDF',
    description:
      'Crea cotizaciones comerciales listas para enviar a tus clientes en menos de un minuto. Personaliza tu logo, colores, impuestos, descarga el PDF profesional o compártelo por WhatsApp y enlace directo.',
    category: 'ventas',
    categoryLabel: 'Ventas y Negocios',
    status: 'available',
    badge: 'Gratis · Sin registro',
    icon: 'file-text',
    accent: 'blue',
    highlights: [
      'PDF vectorial limpio con tu logo y marca',
      'Envío rápido por WhatsApp y enlace compartible',
      'Multimoneda (COP, USD, EUR, MXN) e IVA configurable',
      'Guardado automático local en tu navegador'
    ]
  },
  {
    slug: 'generador-qr',
    title: 'Generador de Códigos QR',
    shortTitle: 'Generador QR',
    description:
      'Crea códigos QR estáticos sin vencimiento para enlaces, WhatsApp directo, Wi-Fi, tarjetas de contacto vCard o correo con el color y logo de tu marca. Descarga gratis en SVG vectorial y PNG HD.',
    category: 'productividad',
    categoryLabel: 'Productividad',
    status: 'available',
    badge: 'Gratis · Sin vencimiento',
    icon: 'qr-code',
    accent: 'violet',
    highlights: [
      'QR directo para Web, WhatsApp, Wi-Fi, vCard y correo',
      'Personalización de color, estilo de módulos, logo y etiqueta',
      'Descarga en SVG vectorial y PNG HD hasta 2048 px',
      'Sin caducidad, sin intermediarios ni marcas de agua'
    ]
  },
  {
    slug: 'cuenta-de-cobro',
    title: 'Generador de Cuentas de Cobro',
    shortTitle: 'Cuenta de Cobro',
    description:
      'Genera cuentas de cobro formales en PDF para personas naturales y freelancers en Colombia con valor automático en letras, declaración Art. 437 E.T., datos bancarios y firma digital.',
    category: 'finanzas',
    categoryLabel: 'Finanzas',
    status: 'available',
    badge: 'Gratis · Formato Colombia',
    icon: 'receipt',
    accent: 'cyan',
    highlights: [
      'Estructura legal "DEBE A" y valor automático en letras',
      'Firma digital dibujada en pantalla o subida en imagen',
      'Datos bancarios (Bancolombia, Nequi, Bre-B) y RUT recordados',
      'PDF vectorial limpio, historial local y aviso por WhatsApp'
    ]
  },
  {
    slug: 'calculadora-roi-automatizacion',
    title: 'Calculadora de ROI para Automatización e IA',
    shortTitle: 'Calculadora ROI IA',
    description:
      'Estima cuántas horas y dinero puede ahorrar tu operación al automatizar procesos repetitivos con software a medida, flujos de WhatsApp y agentes de IA. Descarga el reporte ejecutivo en PDF.',
    category: 'ia',
    categoryLabel: 'Negocios e IA',
    status: 'available',
    badge: 'Gratis · Reporte PDF',
    icon: 'calculator',
    accent: 'emerald',
    highlights: [
      'Cálculo real de ahorro mensual, anual y a 3 años',
      'Payback (meses de recuperación) y gráfico de flujo a 12 meses',
      'Escenarios listos: WhatsApp IA, Finanzas y Logística',
      'Reporte ejecutivo descargable en PDF listo para gerencia'
    ]
  },
  {
    slug: 'generador-codigo-barras',
    title: 'Generador de Códigos de Barras',
    shortTitle: 'Códigos de Barras',
    description:
      'Crea códigos de barras Code 128, EAN-13, EAN-8, UPC-A, Code 39, ITF-14 y Codabar con dígito de control automático, etiqueta con precio del producto y hoja por lotes lista para imprimir.',
    category: 'productividad',
    categoryLabel: 'Productividad',
    status: 'available',
    badge: 'Gratis · SVG y PNG HD',
    icon: 'barcode',
    accent: 'blue',
    highlights: [
      '7 estándares: Code 128, EAN-13 (Colombia 770), UPC, ITF-14',
      'Cálculo automático de dígito verificador GS1',
      'Etiqueta con nombre y precio + modo hoja por lotes (30 ítems)',
      'Descarga nítida en SVG vectorial y PNG hasta 4× para impresión'
    ]
  },
  {
    slug: 'calculadora-iva',
    title: 'Calculadora de IVA (Colombia y LATAM)',
    shortTitle: 'Calculadora de IVA',
    description:
      'Suma o extrae el IVA (19%, 5% o tarifa personalizada) de cualquier precio en segundos. Calcula la base gravable exacta y simula Retención en la fuente y ReteIVA con la fórmula paso a paso.',
    category: 'finanzas',
    categoryLabel: 'Finanzas',
    status: 'available',
    badge: 'Gratis · IVA 19% / 5%',
    icon: 'percent',
    accent: 'cyan',
    highlights: [
      'Modo Sumar IVA (+19%) y Extraer / Quitar IVA (÷ 1,19)',
      'Tarifas rápidas Colombia (19%, 5%) y LATAM/España',
      'Cálculo opcional de ReteFuente y ReteIVA (neto a pagar)',
      'Copia instantánea por cifra, WhatsApp e historial local'
    ]
  }
]

export function getAvailableTools(): ToolItem[] {
  return TOOLS.filter((tool) => tool.status === 'available')
}

export function getToolBySlug(slug: string): ToolItem | undefined {
  return TOOLS.find((tool) => tool.slug === slug)
}
