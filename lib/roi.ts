import { formatCurrency, sanitizeFilenamePart } from '@/lib/quote'
import {
  QuoteCurrency,
  RoiCalculationResult,
  RoiInputData,
  RoiMonthPoint,
  RoiPresetId
} from '@/types/tools'

export interface RoiPresetDefinition {
  id: RoiPresetId
  label: string
  shortDesc: string
  processName: string
  peopleCount: number
  hoursPerPersonPerWeek: number
  hourlyCostByCurrency: Record<QuoteCurrency, number>
  automationPercentage: number
  monthlyErrorCostByCurrency: Record<QuoteCurrency, number>
  initialInvestmentByCurrency: Record<QuoteCurrency, number>
  monthlyOperatingCostByCurrency: Record<QuoteCurrency, number>
}

export const ROI_PRESETS: RoiPresetDefinition[] = [
  {
    id: 'whatsapp-ia',
    label: 'WhatsApp + Agente IA',
    shortDesc: 'Calificación de leads, cotizaciones y respuestas 24/7',
    processName: 'Atención comercial y seguimiento por WhatsApp con IA',
    peopleCount: 3,
    hoursPerPersonPerWeek: 12,
    hourlyCostByCurrency: { COP: 18000, USD: 15, EUR: 18, MXN: 160 },
    automationPercentage: 75,
    monthlyErrorCostByCurrency: { COP: 650000, USD: 300, EUR: 280, MXN: 4500 },
    initialInvestmentByCurrency: { COP: 4500000, USD: 2200, EUR: 2000, MXN: 32000 },
    monthlyOperatingCostByCurrency: { COP: 320000, USD: 120, EUR: 110, MXN: 2000 }
  },
  {
    id: 'finanzas-excel',
    label: 'Reportes, Cobros y Excel',
    shortDesc: 'Consolidación de datos, facturación y alertas automáticas',
    processName: 'Automatización de reportes, cartera y consolidación administrativa',
    peopleCount: 2,
    hoursPerPersonPerWeek: 10,
    hourlyCostByCurrency: { COP: 24000, USD: 22, EUR: 24, MXN: 210 },
    automationPercentage: 80,
    monthlyErrorCostByCurrency: { COP: 500000, USD: 250, EUR: 230, MXN: 3800 },
    initialInvestmentByCurrency: { COP: 5500000, USD: 2600, EUR: 2400, MXN: 38000 },
    monthlyOperatingCostByCurrency: { COP: 250000, USD: 95, EUR: 90, MXN: 1600 }
  },
  {
    id: 'logistica-ops',
    label: 'Operación y Logística',
    shortDesc: 'Asignación de rutas, pedidos, inventarios y notificaciones',
    processName: 'Automatización de despachos, rutas y control operativo',
    peopleCount: 4,
    hoursPerPersonPerWeek: 9,
    hourlyCostByCurrency: { COP: 20000, USD: 18, EUR: 20, MXN: 180 },
    automationPercentage: 70,
    monthlyErrorCostByCurrency: { COP: 900000, USD: 450, EUR: 400, MXN: 6500 },
    initialInvestmentByCurrency: { COP: 8500000, USD: 3800, EUR: 3500, MXN: 58000 },
    monthlyOperatingCostByCurrency: { COP: 450000, USD: 160, EUR: 150, MXN: 2800 }
  },
  {
    id: 'personalizado',
    label: 'Proceso a Medida',
    shortDesc: 'Ajusta libremente cada variable de tu operación',
    processName: 'Automatización de flujo interno de negocio',
    peopleCount: 2,
    hoursPerPersonPerWeek: 8,
    hourlyCostByCurrency: { COP: 22000, USD: 20, EUR: 22, MXN: 190 },
    automationPercentage: 70,
    monthlyErrorCostByCurrency: { COP: 400000, USD: 200, EUR: 180, MXN: 3000 },
    initialInvestmentByCurrency: { COP: 5000000, USD: 2500, EUR: 2300, MXN: 36000 },
    monthlyOperatingCostByCurrency: { COP: 280000, USD: 100, EUR: 95, MXN: 1800 }
  }
]

export function createRoiStateFromPreset(
  presetId: RoiPresetId,
  currency: QuoteCurrency = 'COP',
  companyName = ''
): RoiInputData {
  const preset = ROI_PRESETS.find((p) => p.id === presetId) ?? ROI_PRESETS[0]
  return {
    presetId: preset.id,
    companyName,
    processName: preset.processName,
    currency,
    peopleCount: preset.peopleCount,
    hoursPerPersonPerWeek: preset.hoursPerPersonPerWeek,
    hourlyCost: preset.hourlyCostByCurrency[currency],
    automationPercentage: preset.automationPercentage,
    monthlyErrorCost: preset.monthlyErrorCostByCurrency[currency],
    initialInvestment: preset.initialInvestmentByCurrency[currency],
    monthlyOperatingCost: preset.monthlyOperatingCostByCurrency[currency]
  }
}

export function calculateRoi(input: RoiInputData): RoiCalculationResult {
  const people = Math.max(1, Number.isFinite(input.peopleCount) ? input.peopleCount : 1)
  const hoursPerWeek = Math.max(
    0,
    Number.isFinite(input.hoursPerPersonPerWeek) ? input.hoursPerPersonPerWeek : 0
  )
  const hourlyCost = Math.max(0, Number.isFinite(input.hourlyCost) ? input.hourlyCost : 0)
  const autoFactor =
    Math.max(0, Math.min(100, Number.isFinite(input.automationPercentage) ? input.automationPercentage : 0)) /
    100
  const monthlyError = Math.max(
    0,
    Number.isFinite(input.monthlyErrorCost) ? input.monthlyErrorCost : 0
  )
  const initialInv = Math.max(
    0,
    Number.isFinite(input.initialInvestment) ? input.initialInvestment : 0
  )
  const monthlyOp = Math.max(
    0,
    Number.isFinite(input.monthlyOperatingCost) ? input.monthlyOperatingCost : 0
  )

  const weeksPerMonth = 52 / 12
  const weeklyManualHours = people * hoursPerWeek
  const monthlyManualHours = weeklyManualHours * weeksPerMonth
  const annualManualHours = weeklyManualHours * 52

  const monthlyHoursSaved = monthlyManualHours * autoFactor
  const annualHoursSaved = annualManualHours * autoFactor
  const workDaysSavedPerYear = annualHoursSaved / 8

  const monthlyManualLaborCost = monthlyManualHours * hourlyCost
  const annualCurrentCost = (monthlyManualLaborCost + monthlyError) * 12

  const monthlyGrossSavings = monthlyHoursSaved * hourlyCost + monthlyError * autoFactor
  const monthlyNetSavings = monthlyGrossSavings - monthlyOp
  const annualGrossSavings = monthlyGrossSavings * 12
  const annualNetOperatingSavings = monthlyNetSavings * 12

  const yearOneNetBenefit = annualNetOperatingSavings - initialInv
  const threeYearNetBenefit = monthlyNetSavings * 36 - initialInv

  const totalYearOneCost = initialInv + monthlyOp * 12
  const yearOneRoiPercent =
    totalYearOneCost > 0
      ? ((annualGrossSavings - totalYearOneCost) / totalYearOneCost) * 100
      : annualGrossSavings > 0
        ? 100
        : 0

  const isProfitable = monthlyNetSavings > 0
  const paybackMonths = isProfitable ? (initialInv === 0 ? 0 : initialInv / monthlyNetSavings) : null

  const monthlyTimeline: RoiMonthPoint[] = []
  for (let m = 0; m <= 12; m++) {
    const cumulativeSavings = monthlyGrossSavings * m
    const cumulativeCost = initialInv + monthlyOp * m
    monthlyTimeline.push({
      month: m,
      cumulativeSavings,
      cumulativeCost,
      cumulativeNet: cumulativeSavings - cumulativeCost
    })
  }

  return {
    weeklyManualHours,
    monthlyManualHours,
    annualManualHours,
    monthlyHoursSaved,
    annualHoursSaved,
    workDaysSavedPerYear,
    monthlyManualLaborCost,
    annualCurrentCost,
    monthlyGrossSavings,
    monthlyNetSavings,
    annualGrossSavings,
    annualNetOperatingSavings,
    yearOneNetBenefit,
    threeYearNetBenefit,
    yearOneRoiPercent,
    paybackMonths,
    isProfitable,
    monthlyTimeline
  }
}

export function formatPaybackText(paybackMonths: number | null): string {
  if (paybackMonths === null) return 'Sin retorno'
  if (paybackMonths === 0) return 'Inmediato'
  if (paybackMonths < 1) return '< 1 mes'
  if (paybackMonths > 36) return '> 36 meses'
  return `${paybackMonths.toFixed(1)} meses`
}

export function buildRoiExecutiveSummaryText(
  input: RoiInputData,
  result: RoiCalculationResult
): string {
  const title = input.companyName
    ? `Estimación ROI de Automatización e IA — ${input.companyName}`
    : 'Estimación ROI de Automatización e IA'
  return [
    title,
    `Proceso: ${input.processName || 'Automatización operativa'}`,
    '',
    `• Horas liberadas al año: ${Math.round(result.annualHoursSaved).toLocaleString('es-CO')} h (${Math.round(result.workDaysSavedPerYear)} jornadas de 8h)`,
    `• Ahorro neto mensual estimado: ${formatCurrency(result.monthlyNetSavings, input.currency)}`,
    `• Beneficio neto Año 1 (descontando inversión): ${formatCurrency(result.yearOneNetBenefit, input.currency)}`,
    `• ROI Año 1: ${Math.round(result.yearOneRoiPercent)}%`,
    `• Recuperación de inversión (Payback): ${formatPaybackText(result.paybackMonths)}`,
    `• Proyección neta a 3 años: ${formatCurrency(result.threeYearNetBenefit, input.currency)}`,
    '',
    'Calculado con JuanDRSoft · https://juandrsoft.com/herramientas/calculadora-roi-automatizacion'
  ].join('\n')
}

export function buildRoiWhatsAppUrl(input: RoiInputData, result: RoiCalculationResult): string {
  const text = encodeURIComponent(
    `Hola Juan Diego, acabo de simular mi caso en la Calculadora de ROI de JuanDRSoft y me gustaría evaluar cómo implementarlo:\n\n` +
      `• Proceso: ${input.processName || 'Automatización'}\n` +
      (input.companyName ? `• Empresa: ${input.companyName}\n` : '') +
      `• Equipo: ${input.peopleCount} personas (${input.hoursPerPersonPerWeek} h/sem c/u)\n` +
      `• Horas a liberar al año: ${Math.round(result.annualHoursSaved)} h\n` +
      `• Ahorro neto mensual estimado: ${formatCurrency(result.monthlyNetSavings, input.currency)}\n` +
      `• Payback estimado: ${formatPaybackText(result.paybackMonths)}`
  )
  return `https://wa.me/573145873108?text=${text}`
}

export function buildRoiPdfFilename(input: RoiInputData): string {
  const part = sanitizeFilenamePart(input.companyName || input.processName || 'automatizacion')
  return `Reporte-ROI-${part}.pdf`
}
