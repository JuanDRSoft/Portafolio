import { formatCurrency } from '@/lib/quote'
import {
  IvaCalculationResult,
  IvaInputData,
  SavedIvaEntry
} from '@/types/tools'

export const IVA_STORAGE_KEYS = {
  history: 'juandrsoft_iva_history_v1'
} as const

export const IVA_RATE_PRESETS = [
  { rate: 19, label: '19%', region: 'Colombia (General)' },
  { rate: 5, label: '5%', region: 'Colombia (Diferencial)' },
  { rate: 16, label: '16%', region: 'México' },
  { rate: 21, label: '21%', region: 'España / Argentina' },
  { rate: 18, label: '18%', region: 'Perú / Rep. Dom.' },
  { rate: 15, label: '15%', region: 'Ecuador' },
  { rate: 0, label: '0%', region: 'Exento' }
] as const

export const RETEFUENTE_PRESETS = [
  { rate: 0, label: 'Sin retención (0%)' },
  { rate: 2.5, label: '2.5% · Compras (declarante)' },
  { rate: 3.5, label: '3.5% · Compras (no declarante)' },
  { rate: 4, label: '4% · Servicios (declarante)' },
  { rate: 6, label: '6% · Servicios (no declarante)' },
  { rate: 10, label: '10% · Honorarios (PN)' },
  { rate: 11, label: '11% · Honorarios (PJ)' }
] as const

export const QUICK_AMOUNTS_COP = [100000, 250000, 500000, 1000000, 2500000, 5000000] as const

export function createDefaultIvaInput(): IvaInputData {
  return {
    mode: 'add',
    amount: 1000000,
    taxRate: 19,
    currency: 'COP',
    reteFuenteRate: 0,
    applyReteIva: false,
    reteIvaRate: 15
  }
}

export function calculateIva(input: IvaInputData): IvaCalculationResult {
  const safeAmount = Number.isFinite(input.amount) ? Math.max(0, input.amount) : 0
  const safeRate = Number.isFinite(input.taxRate)
    ? Math.max(0, Math.min(100, input.taxRate))
    : 0
  const factor = safeRate / 100

  let baseAmount = 0
  let ivaAmount = 0
  let totalWithIva = 0

  if (input.mode === 'add') {
    baseAmount = safeAmount
    ivaAmount = baseAmount * factor
    totalWithIva = baseAmount + ivaAmount
  } else {
    totalWithIva = safeAmount
    baseAmount = factor > 0 ? totalWithIva / (1 + factor) : totalWithIva
    ivaAmount = totalWithIva - baseAmount
  }

  const safeReteFuente = Number.isFinite(input.reteFuenteRate)
    ? Math.max(0, Math.min(100, input.reteFuenteRate))
    : 0
  const reteFuenteAmount = baseAmount * (safeReteFuente / 100)

  const safeReteIva =
    input.applyReteIva && Number.isFinite(input.reteIvaRate)
      ? Math.max(0, Math.min(100, input.reteIvaRate))
      : 0
  const reteIvaAmount = ivaAmount * (safeReteIva / 100)

  const netPayable = Math.max(0, totalWithIva - reteFuenteAmount - reteIvaAmount)
  const ivaSharePercent = totalWithIva > 0 ? (ivaAmount / totalWithIva) * 100 : 0

  return {
    baseAmount,
    ivaAmount,
    totalWithIva,
    reteFuenteAmount,
    reteIvaAmount,
    netPayable,
    ivaSharePercent
  }
}

export function buildIvaSummaryText(
  input: IvaInputData,
  result: IvaCalculationResult
): string {
  const modeLabel =
    input.mode === 'add' ? 'Cálculo: Sumar IVA al valor base' : 'Cálculo: Extraer IVA del precio total'
  const lines = [
    `Desglose de IVA (${input.taxRate}%) — ${input.currency}`,
    modeLabel,
    '',
    `• Base gravable (sin IVA): ${formatCurrency(result.baseAmount, input.currency)}`,
    `• IVA (${input.taxRate}%): ${formatCurrency(result.ivaAmount, input.currency)}`,
    `• Total con IVA incluido: ${formatCurrency(result.totalWithIva, input.currency)}`
  ]

  if (result.reteFuenteAmount > 0) {
    lines.push(
      `• Menos ReteFuente (${input.reteFuenteRate}%): -${formatCurrency(result.reteFuenteAmount, input.currency)}`
    )
  }
  if (result.reteIvaAmount > 0) {
    lines.push(
      `• Menos ReteIVA (${input.reteIvaRate}% del IVA): -${formatCurrency(result.reteIvaAmount, input.currency)}`
    )
  }
  if (result.reteFuenteAmount > 0 || result.reteIvaAmount > 0) {
    lines.push(`• Neto a pagar / recibir: ${formatCurrency(result.netPayable, input.currency)}`)
  }

  lines.push('', 'Calculado con JuanDRSoft · https://juandrsoft.com/herramientas/calculadora-iva')
  return lines.join('\n')
}

export function loadIvaHistory(): SavedIvaEntry[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(IVA_STORAGE_KEYS.history)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as SavedIvaEntry[]) : []
  } catch {
    return []
  }
}

export function saveIvaHistory(entries: SavedIvaEntry[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(IVA_STORAGE_KEYS.history, JSON.stringify(entries.slice(0, 10)))
  } catch {
    // Silencioso
  }
}
