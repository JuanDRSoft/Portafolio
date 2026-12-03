import JsBarcode from 'jsbarcode'
import { evaluateQrContrast, renderSvgToPngBlob } from '@/lib/qr'
import { sanitizeFilenamePart } from '@/lib/quote'
import { BarcodeDesignConfig, BarcodeFormatId, BatchBarcodeItem } from '@/types/tools'

export interface BarcodeFormatInfo {
  id: BarcodeFormatId
  label: string
  shortUse: string
  ruleHint: string
  example: string
  numericOnly: boolean
}

export const BARCODE_FORMATS: BarcodeFormatInfo[] = [
  {
    id: 'CODE128',
    label: 'Code 128',
    shortUse: 'SKUs, inventario, logística y envíos',
    ruleHint: 'Acepta letras, números y guiones (ASCII estándar). El más versátil.',
    example: 'SKU-2026-0042',
    numericOnly: false
  },
  {
    id: 'EAN13',
    label: 'EAN-13',
    shortUse: 'Supermercados y retail (Colombia / Global)',
    ruleHint: '12 dígitos (calculamos el 13.º verificador) o 13 dígitos completos. Prefijo Colombia: 770.',
    example: '770123456789',
    numericOnly: true
  },
  {
    id: 'EAN8',
    label: 'EAN-8',
    shortUse: 'Productos pequeños o empaques compactos',
    ruleHint: '7 dígitos (calculamos el 8.º verificador) o 8 dígitos completos.',
    example: '7701234',
    numericOnly: true
  },
  {
    id: 'UPC',
    label: 'UPC-A',
    shortUse: 'Retail y comercio en EE. UU. / Canadá / Amazon',
    ruleHint: '11 dígitos (calculamos el 12.º verificador) o 12 dígitos completos.',
    example: '03600029145',
    numericOnly: true
  },
  {
    id: 'CODE39',
    label: 'Code 39',
    shortUse: 'Activos fijos, industria, carnés y bodegas',
    ruleHint: 'Mayúsculas A–Z, números 0–9 y símbolos (- . $ / + % espacio).',
    example: 'ACTIVO-0194',
    numericOnly: false
  },
  {
    id: 'ITF14',
    label: 'ITF-14',
    shortUse: 'Cajas master, pallets y distribución mayorista',
    ruleHint: '13 dígitos (calculamos el 14.º verificador) o 14 dígitos completos.',
    example: '1770123456789',
    numericOnly: true
  },
  {
    id: 'codabar',
    label: 'Codabar',
    shortUse: 'Laboratorios clínicos, bibliotecas y mensajería',
    ruleHint: 'Números 0–9 y símbolos (- $ : / . +).',
    example: 'A40156B',
    numericOnly: false
  }
]

export const BARCODE_COLOR_PRESETS = [
  { name: 'Negro Estándar', line: '#000000', bg: '#FFFFFF' },
  { name: 'Azul Marino', line: '#0F172A', bg: '#FFFFFF' },
  { name: 'Azul Marca', line: '#1D4ED8', bg: '#FFFFFF' },
  { name: 'Verde Bosque', line: '#065F46', bg: '#FFFFFF' }
] as const

export const DEFAULT_BATCH_TEXT = `770123456789 | Café Especial Molido 500g | $28.000
770987654321 | Panela Orgánica Pulverizada | $12.500
770456123789 | Chocolate Artesanal 70% | $19.900
770321654987 | Miel de Abejas Pura 350g | $24.000`

export function createDefaultBarcodeConfig(): BarcodeDesignConfig {
  return {
    format: 'CODE128',
    value: 'SKU-2026-0042',
    productName: 'Camiseta Algodón Premium — Talla M',
    productPrice: '$69.900',
    lineColor: '#000000',
    bgColor: '#FFFFFF',
    transparentBg: false,
    barWidth: 2,
    barHeight: 82,
    margin: 16,
    displayValue: true,
    fontSize: 15,
    pngScale: 3
  }
}

export function getFormatInfo(format: BarcodeFormatId): BarcodeFormatInfo {
  return BARCODE_FORMATS.find((f) => f.id === format) ?? BARCODE_FORMATS[0]
}

interface JsBarcodeEncodingSegment {
  data: string
  text: string
  options?: {
    height?: number
    textAlign?: 'left' | 'center' | 'right'
  }
}

interface JsBarcodeRawOutput {
  encodings?: JsBarcodeEncodingSegment[]
}

export interface GeneratedBarcodeResult {
  svg: string
  viewWidth: number
  viewHeight: number
  encodedText: string
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function generateBarcodeSvg(
  config: BarcodeDesignConfig,
  override?: { value?: string; productName?: string; productPrice?: string }
): { result: GeneratedBarcodeResult | null; error: string | null } {
  const rawValue = (override?.value ?? config.value).trim()
  if (!rawValue) {
    return { result: null, error: 'Ingresa un código para generar las barras.' }
  }

  const normalizedValue =
    config.format === 'CODE39' ? rawValue.toUpperCase() : rawValue

  const rawOut: JsBarcodeRawOutput = {}
  try {
    // JsBarcode soporta un objeto plano como destino para devolver las codificaciones binarias sin DOM
    JsBarcode(rawOut as unknown as HTMLElement, normalizedValue, {
      format: config.format,
      width: config.barWidth,
      height: config.barHeight,
      displayValue: config.displayValue,
      fontSize: config.fontSize,
      margin: config.margin
    })
  } catch {
    const info = getFormatInfo(config.format)
    return {
      result: null,
      error: `El valor "${rawValue}" no es válido para ${info.label}. ${info.ruleHint}`
    }
  }

  const encodings = rawOut.encodings
  if (!encodings || encodings.length === 0) {
    return { result: null, error: 'No se pudo codificar el valor ingresado.' }
  }

  const barWidth = Math.max(1, Math.min(5, config.barWidth))
  const barHeight = Math.max(36, Math.min(180, config.barHeight))
  const margin = Math.max(8, Math.min(40, config.margin))
  const fontSize = Math.max(10, Math.min(24, config.fontSize))

  const lineColor = /^#[0-9a-fA-F]{6}$/.test(config.lineColor) ? config.lineColor : '#000000'
  const bgColor = /^#[0-9a-fA-F]{6}$/.test(config.bgColor) ? config.bgColor : '#FFFFFF'

  const productName = (override?.productName ?? config.productName).trim()
  const productPrice = (override?.productPrice ?? config.productPrice).trim()
  const hasHeader = Boolean(productName || productPrice)

  const totalBits = encodings.reduce((acc, seg) => acc + seg.data.length, 0)
  const barsAreaWidth = totalBits * barWidth
  const minWidthForHeader = hasHeader ? Math.max(240, productName.length * 7.2 + 28) : 0
  const contentWidth = Math.max(barsAreaWidth, minWidthForHeader)
  const viewWidth = Math.ceil(contentWidth + margin * 2)

  // Altura máxima de barras (EAN/UPC tiene barras guía ligeramente más altas)
  const maxBarHeight = encodings.reduce(
    (max, seg) => Math.max(max, seg.options?.height ?? barHeight),
    barHeight
  )

  const headerHeight = hasHeader ? (productName && productPrice ? 42 : 24) : 0
  const textAreaHeight = config.displayValue ? fontSize + 10 : 0
  const barsStartY = margin + headerHeight
  const barsStartX = (viewWidth - barsAreaWidth) / 2
  const viewHeight = Math.ceil(barsStartY + maxBarHeight + textAreaHeight + margin)

  const shapes: string[] = []

  if (!config.transparentBg) {
    shapes.push(`<rect x="0" y="0" width="${viewWidth}" height="${viewHeight}" fill="${bgColor}" />`)
  }

  // Encabezado opcional de etiqueta (Producto + Precio)
  if (hasHeader) {
    let headerY = margin + 13
    if (productName) {
      const truncated = productName.length > 42 ? `${productName.slice(0, 41)}…` : productName
      shapes.push(
        `<text x="${viewWidth / 2}" y="${headerY}" text-anchor="middle" fill="${lineColor}" font-family="system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif" font-size="13" font-weight="700">${escapeXml(truncated)}</text>`
      )
      headerY += 18
    }
    if (productPrice) {
      shapes.push(
        `<text x="${viewWidth / 2}" y="${headerY}" text-anchor="middle" fill="${lineColor}" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="14" font-weight="800">${escapeXml(productPrice)}</text>`
      )
    }
  }

  // Renderizado optimizado de barras (fusiona '1' consecutivos en un solo <rect>)
  let cursorX = barsStartX
  const encodedTextParts: string[] = []

  for (const seg of encodings) {
    const segWidth = seg.data.length * barWidth
    const segHeight = seg.options?.height ?? barHeight

    let runStart = -1
    for (let i = 0; i <= seg.data.length; i++) {
      const isBar = i < seg.data.length && seg.data[i] === '1'
      if (isBar && runStart === -1) {
        runStart = i
      } else if (!isBar && runStart !== -1) {
        const rectX = cursorX + runStart * barWidth
        const rectW = (i - runStart) * barWidth
        shapes.push(
          `<rect x="${rectX.toFixed(2)}" y="${barsStartY.toFixed(2)}" width="${rectW.toFixed(2)}" height="${segHeight.toFixed(2)}" fill="${lineColor}" />`
        )
        runStart = -1
      }
    }

    if (seg.text) {
      encodedTextParts.push(seg.text)
      if (config.displayValue) {
        const align = seg.options?.textAlign ?? 'center'
        let textX = cursorX + segWidth / 2
        let anchor: 'start' | 'middle' | 'end' = 'middle'
        if (align === 'left') {
          textX = cursorX
          anchor = 'start'
        } else if (align === 'right') {
          textX = cursorX + segWidth
          anchor = 'end'
        }
        const textY = barsStartY + barHeight + fontSize + 4
        shapes.push(
          `<text x="${textX.toFixed(2)}" y="${textY.toFixed(2)}" text-anchor="${anchor}" fill="${lineColor}" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="${fontSize}" font-weight="600" letter-spacing="0.8">${escapeXml(seg.text)}</text>`
        )
      }
    }

    cursorX += segWidth
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewWidth} ${viewHeight}" width="${viewWidth}" height="${viewHeight}" shape-rendering="crispEdges">${shapes.join('')}</svg>`

  return {
    result: {
      svg,
      viewWidth,
      viewHeight,
      encodedText: encodedTextParts.join('') || normalizedValue
    },
    error: null
  }
}

export function parseBatchLines(text: string): BatchBarcodeItem[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 30)
    .map((line, index) => {
      const parts = line.split('|').map((p) => p.trim())
      return {
        id: `batch-${index}-${parts[0]}`,
        code: parts[0] || '',
        name: parts[1] || '',
        price: parts[2] || ''
      }
    })
}

export function buildBarcodeFilename(
  format: BarcodeFormatId,
  value: string,
  ext: 'svg' | 'png'
): string {
  const safeVal = sanitizeFilenamePart(value || 'codigo')
  return `Barcode-${format}-${safeVal}.${ext}`
}

export function generateRandomSampleForFormat(format: BarcodeFormatId): string {
  const randDigits = (len: number) =>
    Array.from({ length: len }, () => Math.floor(Math.random() * 10)).join('')
  switch (format) {
    case 'EAN13':
      return `770${randDigits(9)}`
    case 'EAN8':
      return `770${randDigits(4)}`
    case 'UPC':
      return `0${randDigits(10)}`
    case 'ITF14':
      return `1770${randDigits(9)}`
    case 'CODE39':
      return `PRD-${randDigits(5)}`
    case 'codabar':
      return `A${randDigits(6)}B`
    case 'CODE128':
    default:
      return `SKU-2026-${randDigits(4)}`
  }
}

export { evaluateQrContrast as evaluateBarcodeContrast, renderSvgToPngBlob }
