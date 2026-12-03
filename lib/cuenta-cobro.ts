import {
  cleanPhoneForWhatsApp,
  createItemId,
  formatCurrency,
  getTodayIso,
  incrementQuoteNumber,
  sanitizeFilenamePart
} from '@/lib/quote'
import {
  CuentaCobroBankInfo,
  CuentaCobroData,
  CuentaCobroIssuer,
  CuentaCobroItem,
  CuentaCobroTotals,
  QuoteCurrency,
  SavedCuentaCobroEntry
} from '@/types/tools'

export const CUENTA_COBRO_STORAGE_KEYS = {
  draft: 'juandrsoft_cuenta_cobro_draft_v1',
  profile: 'juandrsoft_cuenta_cobro_profile_v1',
  history: 'juandrsoft_cuenta_cobro_history_v1'
} as const

export const COLOMBIA_BANK_PRESETS = [
  'Bancolombia',
  'Davivienda',
  'Nequi',
  'Daviplata',
  'Nu Colombia',
  'Banco de Bogotá',
  'BBVA Colombia',
  'Lulo Bank',
  'Banco de Occidente'
] as const

export const DEFAULT_TAX_DECLARATION =
  'Declaro bajo la gravedad de juramento que soy persona natural no responsable de IVA (Art. 437 del Estatuto Tributario) y que los ingresos cobrados corresponden a prestación de servicios independientes. Solicito aplicar retención según tabla del Art. 383 del E.T. cuando corresponda.'

export function formatLongDateSpanish(isoDate: string): string {
  if (!isoDate) return '—'
  const parts = isoDate.split('-')
  if (parts.length !== 3) return isoDate
  const [year, month, day] = parts.map(Number)
  if (!year || !month || !day) return isoDate
  const date = new Date(year, month - 1, day)
  return new Intl.DateTimeFormat('es-CO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date)
}

export function createEmptyCuentaItem(): CuentaCobroItem {
  return {
    id: createItemId(),
    description: '',
    details: '',
    quantity: 1,
    unitPrice: 0
  }
}

export function createDefaultCuentaCobro(): CuentaCobroData {
  return {
    number: 'CC-001',
    issueDate: getTodayIso(),
    dueDate: '',
    city: 'Armenia, Quindío',
    currency: 'COP',
    accentColor: '#0F172A',
    showBranding: true,
    logoDataUrl: null,
    signatureDataUrl: null,
    issuer: {
      fullName: 'Tu Nombre Completo',
      documentType: 'C.C.',
      documentNumber: '1.094.000.000',
      rut: 'RUT 1094000000-1',
      email: 'tunombre@correo.com',
      phone: '+57 300 000 0000',
      city: 'Armenia, Quindío',
      address: 'Calle 10 # 15-20'
    },
    client: {
      name: 'Empresa Cliente S.A.S.',
      taxId: 'NIT 901.234.567-8',
      email: 'pagos@cliente.com',
      phone: '+57 310 000 0000',
      city: 'Bogotá D.C.'
    },
    items: [
      {
        id: 'cc-sample-1',
        description: 'Servicios profesionales de desarrollo y soporte de software',
        details: 'Correspondiente al periodo del mes en curso según acuerdo comercial.',
        quantity: 1,
        unitPrice: 2500000
      }
    ],
    retentionRate: 0,
    retentionLabel: 'Retención en la fuente',
    bank: {
      bankName: 'Bancolombia',
      accountType: 'Ahorros',
      accountNumber: '000-000000-00',
      accountHolder: 'Tu Nombre Completo'
    },
    includeTaxDeclaration: true,
    taxDeclarationText: DEFAULT_TAX_DECLARATION,
    notes:
      'Por favor enviar soporte de transferencia al correo o WhatsApp indicado una vez realizado el pago.'
  }
}

export function createNewCuentaFromProfile(
  issuer: CuentaCobroIssuer,
  bank: CuentaCobroBankInfo,
  logoDataUrl: string | null,
  signatureDataUrl: string | null,
  previous: CuentaCobroData
): CuentaCobroData {
  return {
    number: incrementQuoteNumber(previous.number),
    issueDate: getTodayIso(),
    dueDate: '',
    city: issuer.city || previous.city,
    currency: previous.currency,
    accentColor: previous.accentColor,
    showBranding: previous.showBranding,
    logoDataUrl,
    signatureDataUrl,
    issuer: { ...issuer },
    client: {
      name: '',
      taxId: '',
      email: '',
      phone: '',
      city: ''
    },
    items: [createEmptyCuentaItem()],
    retentionRate: 0,
    retentionLabel: previous.retentionLabel || 'Retención en la fuente',
    bank: { ...bank },
    includeTaxDeclaration: previous.includeTaxDeclaration,
    taxDeclarationText: previous.taxDeclarationText,
    notes: previous.notes
  }
}

export function calculateCuentaCobroTotals(data: CuentaCobroData): CuentaCobroTotals {
  const subtotal = data.items.reduce((sum, item) => {
    const qty = Number.isFinite(item.quantity) ? Math.max(0, item.quantity) : 0
    const price = Number.isFinite(item.unitPrice) ? Math.max(0, item.unitPrice) : 0
    return sum + qty * price
  }, 0)

  const rate = Number.isFinite(data.retentionRate)
    ? Math.max(0, Math.min(100, data.retentionRate))
    : 0
  const retentionAmount = subtotal * (rate / 100)
  const netTotal = Math.max(0, subtotal - retentionAmount)

  return {
    subtotal,
    retentionAmount,
    netTotal
  }
}

// --- Conversión exacta de monto a letras en español (Colombia / LATAM) ---

const UNITS = [
  '',
  'UN',
  'DOS',
  'TRES',
  'CUATRO',
  'CINCO',
  'SEIS',
  'SIETE',
  'OCHO',
  'NUEVE'
]

const TEENS = [
  'DIEZ',
  'ONCE',
  'DOCE',
  'TRECE',
  'CATORCE',
  'QUINCE',
  'DIECISÉIS',
  'DIECISIETE',
  'DIECIOCHO',
  'DIECINUEVE'
]

const TWENTIES = [
  'VEINTE',
  'VEINTIÚN',
  'VEINTIDÓS',
  'VEINTITRÉS',
  'VEINTICUATRO',
  'VEINTICINCO',
  'VEINTISÉIS',
  'VEINTISIETE',
  'VEINTIOCHO',
  'VEINTINUEVE'
]

const TENS = [
  '',
  '',
  'VEINTE',
  'TREINTA',
  'CUARENTA',
  'CINCUENTA',
  'SESENTA',
  'SETENTA',
  'OCHENTA',
  'NOVENTA'
]

const HUNDREDS = [
  '',
  'CIENTO',
  'DOSCIENTOS',
  'TRESCIENTOS',
  'CUATROCIENTOS',
  'QUINIENTOS',
  'SEISCIENTOS',
  'SETECIENTOS',
  'OCHOCIENTOS',
  'NOVECIENTOS'
]

function convertHundreds(n: number): string {
  if (n === 0) return ''
  if (n === 100) return 'CIEN'
  const h = Math.floor(n / 100)
  const rem = n % 100
  const parts: string[] = []
  if (h > 0) parts.push(HUNDREDS[h])

  if (rem > 0) {
    if (rem < 10) {
      parts.push(UNITS[rem])
    } else if (rem < 20) {
      parts.push(TEENS[rem - 10])
    } else if (rem < 30) {
      parts.push(TWENTIES[rem - 20])
    } else {
      const t = Math.floor(rem / 10)
      const u = rem % 10
      parts.push(u > 0 ? `${TENS[t]} Y ${UNITS[u]}` : TENS[t])
    }
  }
  return parts.join(' ')
}

function integerToSpanishWords(num: number): string {
  if (num === 0) return 'CERO'
  if (num >= 1_000_000_000_000) return String(num)

  const billions = Math.floor(num / 1_000_000_000)
  const millions = Math.floor((num % 1_000_000_000) / 1_000_000)
  const thousands = Math.floor((num % 1_000_000) / 1_000)
  const rest = num % 1_000

  const parts: string[] = []

  if (billions > 0) {
    parts.push(billions === 1 ? 'MIL MILLONES' : `${convertHundreds(billions)} MIL MILLONES`)
  }
  if (millions > 0) {
    if (millions === 1 && billions === 0) {
      parts.push('UN MILLÓN')
    } else {
      parts.push(`${convertHundreds(millions)} MILLONES`)
    }
  }
  if (thousands > 0) {
    parts.push(thousands === 1 ? 'MIL' : `${convertHundreds(thousands)} MIL`)
  }
  if (rest > 0) {
    parts.push(convertHundreds(rest))
  }

  return parts.join(' ').replace(/\s+/g, ' ').trim()
}

export function amountToSpanishWords(amount: number, currency: QuoteCurrency): string {
  const safe = Number.isFinite(amount) ? Math.max(0, amount) : 0
  const integerPart = Math.floor(safe)
  const cents = Math.round((safe - integerPart) * 100)

  const words = integerToSpanishWords(integerPart)
  const needsDe = integerPart > 0 && integerPart % 1_000_000 === 0
  const deConnector = needsDe ? ' DE' : ''

  const currencyNames: Record<QuoteCurrency, { singular: string; plural: string; suffix: string }> =
    {
      COP: { singular: 'PESO', plural: 'PESOS', suffix: 'M/CTE.' },
      USD: { singular: 'DÓLAR', plural: 'DÓLARES', suffix: 'USD' },
      EUR: { singular: 'EURO', plural: 'EUROS', suffix: 'EUR' },
      MXN: { singular: 'PESO MEXICANO', plural: 'PESOS MEXICANOS', suffix: 'MXN' }
    }

  const cfg = currencyNames[currency] || currencyNames.COP
  const unitLabel = integerPart === 1 ? cfg.singular : cfg.plural

  if (cents > 0) {
    const centsStr = String(cents).padStart(2, '0')
    return `${words}${deConnector} ${unitLabel} CON ${centsStr}/100 ${cfg.suffix}`
  }

  return `${words}${deConnector} ${unitLabel} ${cfg.suffix}`
}

export function buildCuentaCobroPdfFilename(data: CuentaCobroData): string {
  const numPart = sanitizeFilenamePart(data.number || 'CC-001')
  const clientPart = data.client.name ? `-${sanitizeFilenamePart(data.client.name)}` : ''
  return `Cuenta-de-Cobro-${numPart}${clientPart}.pdf`
}

export function buildWhatsAppCuentaCobroUrl(
  data: CuentaCobroData,
  totals: CuentaCobroTotals
): string {
  const clientGreeting = data.client.name ? ` ${data.client.name}` : ''
  const lines: string[] = [
    `Hola${clientGreeting}, te comparto la *Cuenta de Cobro ${data.number || ''}* correspondiente a los servicios prestados.`,
    '',
    `*Valor a pagar:* ${formatCurrency(totals.netTotal, data.currency)} (${data.currency})`
  ]

  const firstItem = data.items.find((i) => i.description.trim())
  if (firstItem) {
    lines.push(`*Concepto:* ${firstItem.description.trim()}`)
  }

  if (data.bank.bankName && data.bank.accountNumber) {
    lines.push(
      `*Datos de transferencia:* ${data.bank.bankName} — ${data.bank.accountType} N.º ${data.bank.accountNumber}`
    )
  }

  if (data.dueDate) {
    lines.push(`*Fecha sugerida de pago:* ${formatLongDateSpanish(data.dueDate)}`)
  }

  lines.push('')
  lines.push(`Adjunto el documento en PDF. Muchas gracias, ${data.issuer.fullName || ''}.`.trim())

  const phone = cleanPhoneForWhatsApp(data.client.phone || '')
  const text = encodeURIComponent(lines.join('\n'))
  return phone.length >= 7 ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`
}

export function loadCuentaCobroDraft(): CuentaCobroData | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(CUENTA_COBRO_STORAGE_KEYS.draft)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CuentaCobroData
    if (!parsed || !Array.isArray(parsed.items)) return null
    return parsed
  } catch {
    return null
  }
}

export function saveCuentaCobroDraft(data: CuentaCobroData): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(CUENTA_COBRO_STORAGE_KEYS.draft, JSON.stringify(data))
    window.localStorage.setItem(
      CUENTA_COBRO_STORAGE_KEYS.profile,
      JSON.stringify({
        issuer: data.issuer,
        bank: data.bank,
        logoDataUrl: data.logoDataUrl,
        signatureDataUrl: data.signatureDataUrl
      })
    )
  } catch {
    // Silencioso si localStorage está bloqueado o lleno
  }
}

export function loadCuentaCobroProfile(): {
  issuer: CuentaCobroIssuer
  bank: CuentaCobroBankInfo
  logoDataUrl: string | null
  signatureDataUrl: string | null
} | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(CUENTA_COBRO_STORAGE_KEYS.profile)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function loadCuentaCobroHistory(): SavedCuentaCobroEntry[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(CUENTA_COBRO_STORAGE_KEYS.history)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as SavedCuentaCobroEntry[]) : []
  } catch {
    return []
  }
}

export function saveCuentaCobroHistory(entries: SavedCuentaCobroEntry[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(
      CUENTA_COBRO_STORAGE_KEYS.history,
      JSON.stringify(entries.slice(0, 12))
    )
  } catch {
    // Silencioso
  }
}
