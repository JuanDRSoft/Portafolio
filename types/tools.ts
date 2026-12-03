export type ToolStatus = 'available' | 'coming-soon'

export type ToolCategory = 'ventas' | 'finanzas' | 'productividad' | 'ia'

export type ToolIconName = 'file-text' | 'receipt' | 'calculator' | 'qr-code' | 'barcode' | 'percent'

export interface ToolItem {
  slug: string
  title: string
  shortTitle: string
  description: string
  category: ToolCategory
  categoryLabel: string
  status: ToolStatus
  badge: string
  icon: ToolIconName
  accent: 'blue' | 'cyan' | 'emerald' | 'violet'
  highlights: string[]
}

export type QuoteCurrency = 'COP' | 'USD' | 'EUR' | 'MXN'

export type DiscountType = 'percent' | 'fixed'

export interface QuoteParty {
  name: string
  taxId: string
  email: string
  phone: string
  address: string
  website?: string
}

export interface QuoteItem {
  id: string
  description: string
  details: string
  quantity: number
  unitPrice: number
}

export interface QuoteData {
  number: string
  title: string
  issueDate: string
  validUntil: string
  currency: QuoteCurrency
  taxLabel: string
  taxRate: number
  discountType: DiscountType
  discountValue: number
  accentColor: string
  showBranding: boolean
  logoDataUrl: string | null
  issuer: QuoteParty
  client: QuoteParty
  items: QuoteItem[]
  paymentTerms: string
  notes: string
}

export interface QuoteTotals {
  subtotal: number
  discountAmount: number
  taxableBase: number
  taxAmount: number
  total: number
}

export interface SavedQuoteEntry {
  id: string
  savedAt: string
  data: QuoteData
}

export type QrMode = 'url' | 'whatsapp' | 'wifi' | 'vcard' | 'email' | 'text'

export type QrModuleStyle = 'square' | 'rounded' | 'dots'

export type QrErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H'

export type QrExportSize = 512 | 1024 | 2048

export interface QrPayloadFields {
  url: string
  whatsappPhone: string
  whatsappMessage: string
  wifiSsid: string
  wifiPassword: string
  wifiEncryption: 'WPA' | 'WEP' | 'nopass'
  wifiHidden: boolean
  vcardFirstName: string
  vcardLastName: string
  vcardOrg: string
  vcardTitle: string
  vcardPhone: string
  vcardEmail: string
  vcardWebsite: string
  emailTo: string
  emailSubject: string
  emailBody: string
  text: string
}

export interface QrDesignConfig {
  fgColor: string
  bgColor: string
  transparentBg: boolean
  moduleStyle: QrModuleStyle
  errorCorrection: QrErrorCorrectionLevel
  quietZone: number
  exportSize: QrExportSize
  logoDataUrl: string | null
  logoScale: number
  frameEnabled: boolean
  frameText: string
}

export interface QrState {
  mode: QrMode
  fields: QrPayloadFields
  design: QrDesignConfig
}

export interface SavedQrEntry {
  id: string
  label: string
  savedAt: string
  state: QrState
}

export type BankAccountType = 'Ahorros' | 'Corriente' | 'Nequi / Daviplata' | 'Llave Bre-B'

export interface CuentaCobroItem {
  id: string
  description: string
  details: string
  quantity: number
  unitPrice: number
}

export interface CuentaCobroIssuer {
  fullName: string
  documentType: 'C.C.' | 'C.E.' | 'NIT' | 'Pasaporte'
  documentNumber: string
  rut: string
  email: string
  phone: string
  city: string
  address: string
}

export interface CuentaCobroClient {
  name: string
  taxId: string
  email: string
  phone: string
  city: string
}

export interface CuentaCobroBankInfo {
  bankName: string
  accountType: BankAccountType
  accountNumber: string
  accountHolder: string
}

export interface CuentaCobroData {
  number: string
  issueDate: string
  dueDate: string
  city: string
  currency: QuoteCurrency
  accentColor: string
  showBranding: boolean
  logoDataUrl: string | null
  signatureDataUrl: string | null
  issuer: CuentaCobroIssuer
  client: CuentaCobroClient
  items: CuentaCobroItem[]
  retentionRate: number
  retentionLabel: string
  bank: CuentaCobroBankInfo
  includeTaxDeclaration: boolean
  taxDeclarationText: string
  notes: string
}

export interface CuentaCobroTotals {
  subtotal: number
  retentionAmount: number
  netTotal: number
}

export interface SavedCuentaCobroEntry {
  id: string
  savedAt: string
  data: CuentaCobroData
}

export type RoiPresetId = 'whatsapp-ia' | 'finanzas-excel' | 'logistica-ops' | 'personalizado'

export interface RoiInputData {
  presetId: RoiPresetId
  companyName: string
  processName: string
  currency: QuoteCurrency
  peopleCount: number
  hoursPerPersonPerWeek: number
  hourlyCost: number
  automationPercentage: number
  monthlyErrorCost: number
  initialInvestment: number
  monthlyOperatingCost: number
}

export interface RoiMonthPoint {
  month: number
  cumulativeNet: number
  cumulativeSavings: number
  cumulativeCost: number
}

export interface RoiCalculationResult {
  weeklyManualHours: number
  monthlyManualHours: number
  annualManualHours: number
  monthlyHoursSaved: number
  annualHoursSaved: number
  workDaysSavedPerYear: number
  monthlyManualLaborCost: number
  annualCurrentCost: number
  monthlyGrossSavings: number
  monthlyNetSavings: number
  annualGrossSavings: number
  annualNetOperatingSavings: number
  yearOneNetBenefit: number
  threeYearNetBenefit: number
  yearOneRoiPercent: number
  paybackMonths: number | null
  isProfitable: boolean
  monthlyTimeline: RoiMonthPoint[]
}

export type BarcodeFormatId =
  | 'CODE128'
  | 'EAN13'
  | 'EAN8'
  | 'UPC'
  | 'CODE39'
  | 'ITF14'
  | 'codabar'

export interface BarcodeDesignConfig {
  format: BarcodeFormatId
  value: string
  productName: string
  productPrice: string
  lineColor: string
  bgColor: string
  transparentBg: boolean
  barWidth: number
  barHeight: number
  margin: number
  displayValue: boolean
  fontSize: number
  pngScale: 2 | 3 | 4
}

export interface BatchBarcodeItem {
  id: string
  code: string
  name: string
  price: string
}

export type IvaCalculationMode = 'add' | 'extract'

export interface IvaInputData {
  mode: IvaCalculationMode
  amount: number
  taxRate: number
  currency: QuoteCurrency
  reteFuenteRate: number
  applyReteIva: boolean
  reteIvaRate: number
}

export interface IvaCalculationResult {
  baseAmount: number
  ivaAmount: number
  totalWithIva: number
  reteFuenteAmount: number
  reteIvaAmount: number
  netPayable: number
  ivaSharePercent: number
}

export interface SavedIvaEntry {
  id: string
  savedAt: string
  input: IvaInputData
  result: IvaCalculationResult
}
