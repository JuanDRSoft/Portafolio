import { buildQuotePdfFilename } from '@/lib/quote'
import { QuoteData } from '@/types/tools'

export async function downloadQuotePdf(data: QuoteData): Promise<void> {
  const [{ pdf }, { default: QuotePdfDocument }] = await Promise.all([
    import('@react-pdf/renderer'),
    import('./QuotePdfDocument')
  ])

  const blob = await pdf(QuotePdfDocument({ data })).toBlob()
  const url = URL.createObjectURL(blob)
  try {
    const link = document.createElement('a')
    link.href = url
    link.download = buildQuotePdfFilename(data)
    document.body.appendChild(link)
    link.click()
    link.remove()
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
}
