import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string'
import {
  QuoteCurrency,
  QuoteData,
  QuoteItem,
  QuoteParty,
  QuoteTotals,
  SavedQuoteEntry
} from '@/types/tools'

export const QUOTE_STORAGE_KEYS = {
  draft: 'juandrsoft_quote_draft_v1',
  issuer: 'juandrsoft_quote_issuer_v1',
  history: 'juandrsoft_quote_history_v1'
} as const

export const CURRENCY_CONFIG: Record<
  QuoteCurrency,
  { code: QuoteCurrency; label: string; locale: string; symbol: string; decimals: number }
> = {
  COP: {
    code: 'COP',
    label: 'COP ($) — Peso colombiano',
    locale: 'es-CO',
    symbol: '$',
    decimals: 0
  },
  USD: {
    code: 'USD',
    label: 'USD ($) — Dólar estadounidense',
    locale: 'en-US',
    symbol: '$',
    decimals: 2
  },
  EUR: {
    code: 'EUR',
    label: 'EUR (€) — Euro',
    locale: 'es-ES',
    symbol: '€',
    decimals: 2
  },
  MXN: {
    code: 'MXN',
    label: 'MXN ($) — Peso mexicano',
    locale: 'es-MX',
    symbol: '$',
    decimals: 2
  }
}

export const ACCENT_PRESETS = [
  { name: 'Azul Estudio', hex: '#2563EB' },
  { name: 'Índigo Pro', hex: '#4F46E5' },
  { name: 'Esmeralda', hex: '#059669' },
  { name: 'Cian Tech', hex: '#0891B2' },
  { name: 'Grafito', hex: '#0F172A' },
  { name: 'Terracota', hex: '#DC2626' }
] as const

export function formatCurrency(amount: number, currency: QuoteCurrency): string {
  const safe = Number.isFinite(amount) ? amount : 0
  const cfg = CURRENCY_CONFIG[currency] || CURRENCY_CONFIG.COP
  try {
    return new Intl.NumberFormat(cfg.locale, {
      style: 'currency',
      currency: cfg.code,
      minimumFractionDigits: cfg.decimals,
      maximumFractionDigits: cfg.decimals
    }).format(safe)
  } catch {
    return `${cfg.symbol} ${safe.toFixed(cfg.decimals)}`
  }
}

export function formatDateSpanish(isoDate: string): string {
  if (!isoDate) return '—'
  const parts = isoDate.split('-')
  if (parts.length !== 3) return isoDate
  const [year, month, day] = parts.map(Number)
  if (!year || !month || !day) return isoDate
  const date = new Date(year, month - 1, day)
  return new Intl.DateTimeFormat('es-CO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(date)
}

export function getTodayIso(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function addDaysIso(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() + days)
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function createItemId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `item_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

export function createEmptyItem(): QuoteItem {
  return {
    id: createItemId(),
    description: '',
    details: '',
    quantity: 1,
    unitPrice: 0
  }
}

export function createDefaultQuote(): QuoteData {
  return {
    number: 'COT-001',
    title: 'Propuesta de Servicios Digitales',
    issueDate: getTodayIso(),
    validUntil: addDaysIso(15),
    currency: 'COP',
    taxLabel: 'IVA',
    taxRate: 19,
    discountType: 'percent',
    discountValue: 0,
    accentColor: '#2563EB',
    showBranding: true,
    logoDataUrl: null,
    issuer: {
      name: 'Tu Empresa o Nombre Comercial',
      taxId: 'NIT 900.123.456-7',
      email: 'contacto@tuempresa.com',
      phone: '+57 300 000 0000',
      address: 'Armenia, Quindío · Colombia',
      website: 'www.tuempresa.com'
    },
    client: {
      name: 'Cliente Ejemplo S.A.S.',
      taxId: 'NIT 901.987.654-3',
      email: 'compras@cliente.com',
      phone: '+57 310 000 0000',
      address: 'Bogotá D.C., Colombia'
    },
    items: [
      {
        id: 'sample-1',
        description: 'Diseño y desarrollo de sitio web corporativo',
        details: 'Diseño responsivo, optimización SEO técnica y formulario de contacto.',
        quantity: 1,
        unitPrice: 1800000
      },
      {
        id: 'sample-2',
        description: 'Integración con WhatsApp Business y analítica',
        details: 'Botón inteligente de conversión y configuración de eventos clave.',
        quantity: 1,
        unitPrice: 450000
      }
    ],
    paymentTerms: '50% de anticipo al aprobar la cotización y 50% contra entrega final.',
    notes:
      'Los tiempos de entrega inician una vez recibido el anticipo y la información base del proyecto. Esta cotización tiene validez hasta la fecha indicada.'
  }
}

export function incrementQuoteNumber(current: string): string {
  const match = current.match(/^(.*?)(\d+)$/)
  if (!match) return `${current || 'COT'}-002`
  const [, prefix, numStr] = match
  const nextNum = String(Number(numStr) + 1).padStart(numStr.length, '0')
  return `${prefix}${nextNum}`
}

export function createNewQuoteFromIssuer(
  issuer: QuoteParty,
  logoDataUrl: string | null,
  previousQuote: QuoteData
): QuoteData {
  return {
    number: incrementQuoteNumber(previousQuote.number),
    title: 'Cotización Comercial',
    issueDate: getTodayIso(),
    validUntil: addDaysIso(15),
    currency: previousQuote.currency,
    taxLabel: previousQuote.taxLabel,
    taxRate: previousQuote.taxRate,
    discountType: 'percent',
    discountValue: 0,
    accentColor: previousQuote.accentColor,
    showBranding: previousQuote.showBranding,
    logoDataUrl,
    issuer: { ...issuer },
    client: {
      name: '',
      taxId: '',
      email: '',
      phone: '',
      address: ''
    },
    items: [createEmptyItem()],
    paymentTerms: previousQuote.paymentTerms,
    notes: previousQuote.notes
  }
}

export function calculateQuoteTotals(data: QuoteData): QuoteTotals {
  const subtotal = data.items.reduce((sum, item) => {
    const qty = Number.isFinite(item.quantity) ? Math.max(0, item.quantity) : 0
    const price = Number.isFinite(item.unitPrice) ? Math.max(0, item.unitPrice) : 0
    return sum + qty * price
  }, 0)

  const rawDiscount = Number.isFinite(data.discountValue) ? Math.max(0, data.discountValue) : 0
  const discountAmount =
    data.discountType === 'percent'
      ? Math.min(subtotal, subtotal * (Math.min(100, rawDiscount) / 100))
      : Math.min(subtotal, rawDiscount)

  const taxableBase = Math.max(0, subtotal - discountAmount)
  const safeTaxRate = Number.isFinite(data.taxRate) ? Math.max(0, Math.min(100, data.taxRate)) : 0
  const taxAmount = taxableBase * (safeTaxRate / 100)
  const total = taxableBase + taxAmount

  return {
    subtotal,
    discountAmount,
    taxableBase,
    taxAmount,
    total
  }
}

export function sanitizeFilenamePart(value: string): string {
  return (
    value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9-_]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48) || 'documento'
  )
}

export function buildQuotePdfFilename(data: QuoteData): string {
  const numPart = sanitizeFilenamePart(data.number || 'COT-001')
  const clientPart = data.client.name ? `-${sanitizeFilenamePart(data.client.name)}` : ''
  return `Cotizacion-${numPart}${clientPart}.pdf`
}

export function cleanPhoneForWhatsApp(phone: string): string {
  return phone.replace(/[^\d]/g, '')
}

export function buildWhatsAppQuoteUrl(
  data: QuoteData,
  totals: QuoteTotals,
  shareUrl?: string
): string {
  const greetingName = data.client.name ? ` ${data.client.name}` : ''
  const issuerName = data.issuer.name || 'nuestro equipo'
  const lines: string[] = [
    `Hola${greetingName}, te comparto la cotización *${data.number || 'N/A'}*${data.title ? ` — ${data.title}` : ''}.`,
    ''
  ]

  const nonEmptyItems = data.items.filter((i) => i.description.trim() || i.unitPrice > 0)
  if (nonEmptyItems.length > 0) {
    lines.push('*Resumen de ítems:*')
    nonEmptyItems.slice(0, 8).forEach((item, idx) => {
      const lineTotal = Math.max(0, item.quantity) * Math.max(0, item.unitPrice)
      lines.push(
        `${idx + 1}. ${item.description || 'Ítem'} (${item.quantity} × ${formatCurrency(item.unitPrice, data.currency)}) = ${formatCurrency(lineTotal, data.currency)}`
      )
    })
    if (nonEmptyItems.length > 8) {
      lines.push(`... y ${nonEmptyItems.length - 8} ítems adicionales.`)
    }
    lines.push('')
  }

  lines.push(`*Subtotal:* ${formatCurrency(totals.subtotal, data.currency)}`)
  if (totals.discountAmount > 0) {
    lines.push(`*Descuento:* -${formatCurrency(totals.discountAmount, data.currency)}`)
  }
  if (data.taxRate > 0) {
    lines.push(
      `*${data.taxLabel || 'IVA'} (${data.taxRate}%):* ${formatCurrency(totals.taxAmount, data.currency)}`
    )
  }
  lines.push(`*Total:* ${formatCurrency(totals.total, data.currency)} (${data.currency})`)

  if (data.validUntil) {
    lines.push(`*Válida hasta:* ${formatDateSpanish(data.validUntil)}`)
  }

  if (shareUrl) {
    lines.push('')
    lines.push(`Ver y descargar cotización en línea:`)
    lines.push(shareUrl)
  }

  lines.push('')
  lines.push(`Quedo atento a tus comentarios. Saludos, ${issuerName}.`)

  const text = encodeURIComponent(lines.join('\n'))
  const phone = cleanPhoneForWhatsApp(data.client.phone || '')
  return phone.length >= 7 ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`
}

/**
 * Codifica la cotización en un parámetro compacto de URL usando LZ-String.
 * Se omite logoDataUrl para mantener enlaces cortos y compatibles con WhatsApp.
 */
export function encodeQuoteToParam(data: QuoteData): string {
  const payload: QuoteData = {
    ...data,
    logoDataUrl: null
  }
  return compressToEncodedURIComponent(JSON.stringify(payload))
}

export function decodeQuoteFromParam(param: string): QuoteData | null {
  if (!param) return null
  try {
    const json = decompressFromEncodedURIComponent(param)
    if (!json) return null
    const parsed = JSON.parse(json) as Partial<QuoteData>
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.items)) {
      return null
    }

    const fallback = createDefaultQuote()
    const validCurrencies: QuoteCurrency[] = ['COP', 'USD', 'EUR', 'MXN']
    const currency = validCurrencies.includes(parsed.currency as QuoteCurrency)
      ? (parsed.currency as QuoteCurrency)
      : 'COP'

    return {
      number: typeof parsed.number === 'string' ? parsed.number : fallback.number,
      title: typeof parsed.title === 'string' ? parsed.title : '',
      issueDate: typeof parsed.issueDate === 'string' ? parsed.issueDate : fallback.issueDate,
      validUntil: typeof parsed.validUntil === 'string' ? parsed.validUntil : '',
      currency,
      taxLabel: typeof parsed.taxLabel === 'string' ? parsed.taxLabel : 'IVA',
      taxRate: typeof parsed.taxRate === 'number' && Number.isFinite(parsed.taxRate) ? parsed.taxRate : 0,
      discountType: parsed.discountType === 'fixed' ? 'fixed' : 'percent',
      discountValue:
        typeof parsed.discountValue === 'number' && Number.isFinite(parsed.discountValue)
          ? parsed.discountValue
          : 0,
      accentColor:
        typeof parsed.accentColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(parsed.accentColor)
          ? parsed.accentColor
          : '#2563EB',
      showBranding: typeof parsed.showBranding === 'boolean' ? parsed.showBranding : true,
      logoDataUrl: null,
      issuer: {
        name: parsed.issuer?.name || '',
        taxId: parsed.issuer?.taxId || '',
        email: parsed.issuer?.email || '',
        phone: parsed.issuer?.phone || '',
        address: parsed.issuer?.address || '',
        website: parsed.issuer?.website || ''
      },
      client: {
        name: parsed.client?.name || '',
        taxId: parsed.client?.taxId || '',
        email: parsed.client?.email || '',
        phone: parsed.client?.phone || '',
        address: parsed.client?.address || ''
      },
      items: parsed.items.slice(0, 60).map((item, index) => ({
        id: typeof item?.id === 'string' ? item.id : `shared-${index}`,
        description: typeof item?.description === 'string' ? item.description : '',
        details: typeof item?.details === 'string' ? item.details : '',
        quantity: typeof item?.quantity === 'number' && Number.isFinite(item.quantity) ? item.quantity : 1,
        unitPrice:
          typeof item?.unitPrice === 'number' && Number.isFinite(item.unitPrice) ? item.unitPrice : 0
      })),
      paymentTerms: typeof parsed.paymentTerms === 'string' ? parsed.paymentTerms : '',
      notes: typeof parsed.notes === 'string' ? parsed.notes : ''
    }
  } catch {
    return null
  }
}

/**
 * Redimensiona y convierte cualquier imagen (PNG, JPG, WebP, SVG) a un PNG liviano en base64
 * para evitar errores en localStorage y garantizar compatibilidad total en @react-pdf/renderer.
 */
export function processLogoFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Selecciona un archivo de imagen válido (PNG, JPG, WebP o SVG).'))
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      reject(new Error('El logo no puede superar los 5 MB.'))
      return
    }

    const reader = new FileReader()
    reader.onerror = () => reject(new Error('No se pudo leer la imagen seleccionada.'))
    reader.onload = () => {
      const img = new window.Image()
      img.onerror = () => reject(new Error('Formato de imagen no compatible.'))
      img.onload = () => {
        const maxWidth = 360
        const maxHeight = 140
        let width = img.naturalWidth || maxWidth
        let height = img.naturalHeight || maxHeight

        const ratio = Math.min(maxWidth / width, maxHeight / height, 1)
        width = Math.max(1, Math.round(width * ratio))
        height = Math.max(1, Math.round(height * ratio))

        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('Tu navegador no permite procesar imágenes.'))
          return
        }
        ctx.clearRect(0, 0, width, height)
        ctx.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL('image/png'))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

export function loadSavedDraft(): QuoteData | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(QUOTE_STORAGE_KEYS.draft)
    if (!raw) return null
    const parsed = JSON.parse(raw) as QuoteData
    if (!parsed || !Array.isArray(parsed.items)) return null
    return parsed
  } catch {
    return null
  }
}

export function saveDraft(data: QuoteData): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(QUOTE_STORAGE_KEYS.draft, JSON.stringify(data))
    window.localStorage.setItem(
      QUOTE_STORAGE_KEYS.issuer,
      JSON.stringify({ issuer: data.issuer, logoDataUrl: data.logoDataUrl })
    )
  } catch {
    // Silencioso si localStorage está lleno o bloqueado en navegación privada
  }
}

export function loadSavedIssuer(): { issuer: QuoteParty; logoDataUrl: string | null } | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(QUOTE_STORAGE_KEYS.issuer)
    if (!raw) return null
    return JSON.parse(raw) as { issuer: QuoteParty; logoDataUrl: string | null }
  } catch {
    return null
  }
}

export function loadQuoteHistory(): SavedQuoteEntry[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(QUOTE_STORAGE_KEYS.history)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as SavedQuoteEntry[]) : []
  } catch {
    return []
  }
}

export function saveQuoteHistory(entries: SavedQuoteEntry[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(QUOTE_STORAGE_KEYS.history, JSON.stringify(entries.slice(0, 12)))
  } catch {
    // Silencioso si se excede cuota
  }
}
