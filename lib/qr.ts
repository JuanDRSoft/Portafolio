import QRCode from 'qrcode'
import {
  QrDesignConfig,
  QrErrorCorrectionLevel,
  QrMode,
  QrPayloadFields,
  QrState,
  SavedQrEntry
} from '@/types/tools'

export const QR_STORAGE_KEYS = {
  history: 'juandrsoft_qr_history_v1'
} as const

export const QR_COLOR_PRESETS = [
  { name: 'Obsidiana', fg: '#0F172A', bg: '#FFFFFF' },
  { name: 'Azul Marca', fg: '#1D4ED8', bg: '#FFFFFF' },
  { name: 'WhatsApp', fg: '#047857', bg: '#FFFFFF' },
  { name: 'Violeta', fg: '#6D28D9', bg: '#FFFFFF' },
  { name: 'Cian Tech', fg: '#0E7490', bg: '#FFFFFF' },
  { name: 'Carmesí', fg: '#B91C1C', bg: '#FFFFFF' }
] as const

export const DEFAULT_FRAME_LABELS: Record<QrMode, string> = {
  url: 'Escanea para visitar',
  whatsapp: 'Escríbenos por WhatsApp',
  wifi: 'Escanea para conectar al Wi-Fi',
  vcard: 'Guarda mi contacto',
  email: 'Envíanos un correo',
  text: 'Escanea el código'
}

export function createDefaultQrState(): QrState {
  return {
    mode: 'url',
    fields: {
      url: 'https://juandrsoft.com',
      whatsappPhone: '+57 314 587 3108',
      whatsappMessage: 'Hola, me gustaría solicitar más información.',
      wifiSsid: '',
      wifiPassword: '',
      wifiEncryption: 'WPA',
      wifiHidden: false,
      vcardFirstName: '',
      vcardLastName: '',
      vcardOrg: '',
      vcardTitle: '',
      vcardPhone: '',
      vcardEmail: '',
      vcardWebsite: '',
      emailTo: '',
      emailSubject: '',
      emailBody: '',
      text: ''
    },
    design: {
      fgColor: '#0F172A',
      bgColor: '#FFFFFF',
      transparentBg: false,
      moduleStyle: 'rounded',
      errorCorrection: 'M',
      quietZone: 4,
      exportSize: 1024,
      logoDataUrl: null,
      logoScale: 0.2,
      frameEnabled: false,
      frameText: 'Escanea para visitar'
    }
  }
}

function escapeWifiValue(value: string): string {
  return value.replace(/([\\;,:"])/g, '\\$1')
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function sanitizeVCardLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

export function buildQrPayload(mode: QrMode, fields: QrPayloadFields): string {
  switch (mode) {
    case 'url': {
      const raw = fields.url.trim()
      if (!raw) return ''
      if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(raw)) return raw
      return `https://${raw}`
    }
    case 'whatsapp': {
      const digits = fields.whatsappPhone.replace(/[^\d]/g, '')
      const msg = fields.whatsappMessage.trim()
      if (!digits) return ''
      return msg
        ? `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`
        : `https://wa.me/${digits}`
    }
    case 'wifi': {
      const ssid = fields.wifiSsid.trim()
      if (!ssid) return ''
      const enc = fields.wifiEncryption
      const pwd = enc === 'nopass' ? '' : escapeWifiValue(fields.wifiPassword)
      const hidden = fields.wifiHidden ? 'H:true;' : ''
      return `WIFI:T:${enc};S:${escapeWifiValue(ssid)};P:${pwd};${hidden};`
    }
    case 'vcard': {
      const first = sanitizeVCardLine(fields.vcardFirstName)
      const last = sanitizeVCardLine(fields.vcardLastName)
      const org = sanitizeVCardLine(fields.vcardOrg)
      const title = sanitizeVCardLine(fields.vcardTitle)
      const phone = sanitizeVCardLine(fields.vcardPhone)
      const email = sanitizeVCardLine(fields.vcardEmail)
      const website = sanitizeVCardLine(fields.vcardWebsite)

      const fullName = [first, last].filter(Boolean).join(' ')
      if (!fullName && !org && !phone && !email) return ''

      const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${last};${first};;;`,
        `FN:${fullName || org}`
      ]
      if (org) lines.push(`ORG:${org}`)
      if (title) lines.push(`TITLE:${title}`)
      if (phone) lines.push(`TEL;TYPE=CELL:${phone}`)
      if (email) lines.push(`EMAIL:${email}`)
      if (website) {
        const normalizedUrl = /^https?:\/\//i.test(website) ? website : `https://${website}`
        lines.push(`URL:${normalizedUrl}`)
      }
      lines.push('END:VCARD')
      return lines.join('\n')
    }
    case 'email': {
      const to = fields.emailTo.trim()
      if (!to) return ''
      const params: string[] = []
      if (fields.emailSubject.trim()) {
        params.push(`subject=${encodeURIComponent(fields.emailSubject.trim())}`)
      }
      if (fields.emailBody.trim()) {
        params.push(`body=${encodeURIComponent(fields.emailBody.trim())}`)
      }
      return params.length > 0 ? `mailto:${to}?${params.join('&')}` : `mailto:${to}`
    }
    case 'text':
      return fields.text.trim()
  }
}

export function getQrShortLabel(state: QrState): string {
  switch (state.mode) {
    case 'url':
      return state.fields.url.trim() || 'Enlace Web'
    case 'whatsapp':
      return state.fields.whatsappPhone.trim() || 'WhatsApp'
    case 'wifi':
      return state.fields.wifiSsid.trim() ? `Wi-Fi: ${state.fields.wifiSsid.trim()}` : 'Red Wi-Fi'
    case 'vcard':
      return (
        [state.fields.vcardFirstName, state.fields.vcardLastName].filter(Boolean).join(' ') ||
        state.fields.vcardOrg ||
        'Contacto vCard'
      )
    case 'email':
      return state.fields.emailTo.trim() || 'Correo'
    case 'text':
      return state.fields.text.trim().slice(0, 32) || 'Texto'
  }
}

export function buildQrFilename(state: QrState, ext: 'svg' | 'png'): string {
  const base = getQrShortLabel(state)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^https?:\/\//i, '')
    .replace(/[^a-zA-Z0-9-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40)
  return `QR-${state.mode}-${base || 'codigo'}.${ext}`
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const match = hex.trim().match(/^#([0-9a-fA-F]{6})$/)
  if (!match) return null
  const num = parseInt(match[1], 16)
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  }
}

function relativeLuminance({ r, g, b }: { r: number; g: number; b: number }): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

export function evaluateQrContrast(
  fgHex: string,
  bgHex: string,
  transparentBg: boolean
): { ratio: number; isLowContrast: boolean; isInverted: boolean } {
  const fg = hexToRgb(fgHex)
  const bg = hexToRgb(transparentBg ? '#FFFFFF' : bgHex)
  if (!fg || !bg) {
    return { ratio: 21, isLowContrast: false, isInverted: false }
  }
  const lumFg = relativeLuminance(fg)
  const lumBg = relativeLuminance(bg)
  const lighter = Math.max(lumFg, lumBg)
  const darker = Math.min(lumFg, lumBg)
  const ratio = (lighter + 0.05) / (darker + 0.05)
  return {
    ratio,
    isLowContrast: ratio < 3.5,
    isInverted: !transparentBg && lumFg > lumBg
  }
}

function isFinderPatternModule(row: number, col: number, size: number): boolean {
  const inTopLeft = row < 7 && col < 7
  const inTopRight = row < 7 && col >= size - 7
  const inBottomLeft = row >= size - 7 && col < 7
  return inTopLeft || inTopRight || inBottomLeft
}

export interface GeneratedQrResult {
  svg: string
  viewWidth: number
  viewHeight: number
  moduleCount: number
  effectiveLevel: QrErrorCorrectionLevel
}

export function generateQrSvg(payload: string, design: QrDesignConfig): GeneratedQrResult | null {
  if (!payload.trim()) return null

  const effectiveLevel: QrErrorCorrectionLevel = design.logoDataUrl
    ? 'H'
    : design.errorCorrection

  const qr = QRCode.create(payload, { errorCorrectionLevel: effectiveLevel })
  const moduleCount = qr.modules.size
  const quietZone = Math.max(1, Math.min(8, Math.round(design.quietZone)))

  const cell = 10
  const qrSizePx = (moduleCount + quietZone * 2) * cell
  const frameHeightPx = design.frameEnabled && design.frameText.trim() ? Math.round(qrSizePx * 0.16) : 0
  const viewWidth = qrSizePx
  const viewHeight = qrSizePx + frameHeightPx

  const fg = /^#[0-9a-fA-F]{6}$/.test(design.fgColor) ? design.fgColor : '#0F172A'
  const bg = /^#[0-9a-fA-F]{6}$/.test(design.bgColor) ? design.bgColor : '#FFFFFF'

  // Zona segura central si hay logo (se limpian módulos debajo del logo para nitidez)
  const hasLogo = Boolean(design.logoDataUrl)
  const logoFraction = Math.max(0.14, Math.min(0.24, design.logoScale))
  const logoBoxPx = hasLogo ? Math.round(moduleCount * cell * logoFraction) : 0
  const logoPaddingPx = hasLogo ? Math.round(cell * 1.1) : 0
  const cutoutPx = logoBoxPx + logoPaddingPx * 2
  const centerPx = qrSizePx / 2
  const cutoutMin = centerPx - cutoutPx / 2
  const cutoutMax = centerPx + cutoutPx / 2

  const shapes: string[] = []

  // Fondo (sólido o transparente)
  if (!design.transparentBg) {
    shapes.push(`<rect x="0" y="0" width="${viewWidth}" height="${viewHeight}" fill="${bg}" />`)
  }

  // Render de los 3 ojos (finder patterns) con geometría nítida según estilo
  const finderOrigins = [
    { row: 0, col: 0 },
    { row: 0, col: moduleCount - 7 },
    { row: moduleCount - 7, col: 0 }
  ]

  const outerRadius = design.moduleStyle === 'square' ? 0 : cell * 1.35
  const innerRadius = design.moduleStyle === 'square' ? 0 : design.moduleStyle === 'dots' ? cell * 1.5 : cell * 0.75

  for (const origin of finderOrigins) {
    const x = (origin.col + quietZone) * cell
    const y = (origin.row + quietZone) * cell
    // Marco exterior 7x7 (trazo de 1 módulo centrado)
    shapes.push(
      `<rect x="${x + cell / 2}" y="${y + cell / 2}" width="${cell * 6}" height="${cell * 6}" rx="${outerRadius}" ry="${outerRadius}" fill="none" stroke="${fg}" stroke-width="${cell}" />`
    )
    // Centro 3x3
    shapes.push(
      `<rect x="${x + cell * 2}" y="${y + cell * 2}" width="${cell * 3}" height="${cell * 3}" rx="${innerRadius}" ry="${innerRadius}" fill="${fg}" />`
    )
  }

  // Módulos de datos
  for (let row = 0; row < moduleCount; row++) {
    for (let col = 0; col < moduleCount; col++) {
      if (!qr.modules.get(row, col)) continue
      if (isFinderPatternModule(row, col, moduleCount)) continue

      const x = (col + quietZone) * cell
      const y = (row + quietZone) * cell
      const cx = x + cell / 2
      const cy = y + cell / 2

      if (hasLogo && cx >= cutoutMin && cx <= cutoutMax && cy >= cutoutMin && cy <= cutoutMax) {
        continue
      }

      if (design.moduleStyle === 'dots') {
        const r = cell * 0.43
        shapes.push(`<circle cx="${cx}" cy="${cy}" r="${r.toFixed(2)}" fill="${fg}" />`)
      } else if (design.moduleStyle === 'rounded') {
        const inset = cell * 0.06
        const side = cell - inset * 2
        const rx = cell * 0.3
        shapes.push(
          `<rect x="${(x + inset).toFixed(2)}" y="${(y + inset).toFixed(2)}" width="${side.toFixed(2)}" height="${side.toFixed(2)}" rx="${rx.toFixed(2)}" ry="${rx.toFixed(2)}" fill="${fg}" />`
        )
      } else {
        // Ligero overlap (0.2) evita líneas subpixel en zoom SVG
        shapes.push(
          `<rect x="${x}" y="${y}" width="${cell + 0.2}" height="${cell + 0.2}" fill="${fg}" />`
        )
      }
    }
  }

  // Logo central con respaldo limpio
  if (hasLogo && design.logoDataUrl) {
    const cutoutRadius = Math.round(cutoutPx * 0.18)
    const cutoutFill = design.transparentBg ? '#FFFFFF' : bg
    shapes.push(
      `<rect x="${cutoutMin.toFixed(1)}" y="${cutoutMin.toFixed(1)}" width="${cutoutPx.toFixed(1)}" height="${cutoutPx.toFixed(1)}" rx="${cutoutRadius}" ry="${cutoutRadius}" fill="${cutoutFill}" />`
    )
    const logoX = centerPx - logoBoxPx / 2
    const logoY = centerPx - logoBoxPx / 2
    shapes.push(
      `<image href="${design.logoDataUrl}" x="${logoX.toFixed(1)}" y="${logoY.toFixed(1)}" width="${logoBoxPx}" height="${logoBoxPx}" preserveAspectRatio="xMidYMid meet" />`
    )
  }

  // Marco / Etiqueta inferior opcional
  if (frameHeightPx > 0) {
    const padX = quietZone * cell
    const pillHeight = Math.round(frameHeightPx * 0.72)
    const pillY = qrSizePx + Math.round((frameHeightPx - pillHeight) * 0.28)
    const pillWidth = viewWidth - padX * 2
    const pillRadius = Math.round(pillHeight * 0.32)
    const fontSize = Math.max(14, Math.min(Math.round(pillHeight * 0.44), Math.round(pillWidth / Math.max(10, design.frameText.trim().length * 0.65))))
    const textY = pillY + pillHeight / 2 + fontSize * 0.35

    // Contraste del texto sobre la píldora con color fg
    const fgRgb = hexToRgb(fg)
    const pillTextColor = fgRgb && relativeLuminance(fgRgb) > 0.45 ? '#0F172A' : '#FFFFFF'

    shapes.push(
      `<rect x="${padX}" y="${pillY}" width="${pillWidth}" height="${pillHeight}" rx="${pillRadius}" ry="${pillRadius}" fill="${fg}" />`
    )
    shapes.push(
      `<text x="${viewWidth / 2}" y="${textY.toFixed(1)}" text-anchor="middle" fill="${pillTextColor}" font-family="system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif" font-size="${fontSize}" font-weight="700" letter-spacing="0.4">${escapeXml(design.frameText.trim())}</text>`
    )
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewWidth} ${viewHeight}" width="${viewWidth}" height="${viewHeight}" shape-rendering="geometricPrecision">${shapes.join('')}</svg>`

  return {
    svg,
    viewWidth,
    viewHeight,
    moduleCount,
    effectiveLevel
  }
}

export function renderSvgToPngBlob(
  svgString: string,
  viewWidth: number,
  viewHeight: number,
  targetWidth: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const targetHeight = Math.round((targetWidth * viewHeight) / viewWidth)
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(svgBlob)

    const img = new window.Image()
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = targetWidth
        canvas.height = targetHeight
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('No se pudo inicializar el lienzo para exportar PNG.'))
          return
        }
        ctx.clearRect(0, 0, targetWidth, targetHeight)
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight)
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('No se pudo generar la imagen PNG.'))
              return
            }
            resolve(blob)
          },
          'image/png',
          1
        )
      } finally {
        URL.revokeObjectURL(url)
      }
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Error al renderizar el código QR en PNG.'))
    }
    img.src = url
  })
}

export function processQrLogoFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Selecciona un archivo de imagen válido (PNG, JPG, WebP o SVG).'))
      return
    }
    if (file.size > 4 * 1024 * 1024) {
      reject(new Error('El logo no puede superar los 4 MB.'))
      return
    }

    const reader = new FileReader()
    reader.onerror = () => reject(new Error('No se pudo leer la imagen seleccionada.'))
    reader.onload = () => {
      const img = new window.Image()
      img.onerror = () => reject(new Error('Formato de imagen no compatible.'))
      img.onload = () => {
        const maxDim = 256
        const ratio = Math.min(maxDim / (img.naturalWidth || maxDim), maxDim / (img.naturalHeight || maxDim), 1)
        const w = Math.max(1, Math.round((img.naturalWidth || maxDim) * ratio))
        const h = Math.max(1, Math.round((img.naturalHeight || maxDim) * ratio))

        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('No se pudo procesar la imagen en este navegador.'))
          return
        }
        ctx.clearRect(0, 0, w, h)
        ctx.drawImage(img, 0, 0, w, h)
        resolve(canvas.toDataURL('image/png'))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

export function loadQrHistory(): SavedQrEntry[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(QR_STORAGE_KEYS.history)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as SavedQrEntry[]) : []
  } catch {
    return []
  }
}

export function saveQrHistory(entries: SavedQrEntry[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(QR_STORAGE_KEYS.history, JSON.stringify(entries.slice(0, 10)))
  } catch {
    // Silencioso si localStorage excede cuota
  }
}
