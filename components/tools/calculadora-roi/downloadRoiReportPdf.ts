import { buildRoiPdfFilename } from '@/lib/roi'
import { RoiInputData } from '@/types/tools'

export async function downloadRoiReportPdf(input: RoiInputData): Promise<void> {
  const [{ pdf }, { default: RoiReportPdfDocument }] = await Promise.all([
    import('@react-pdf/renderer'),
    import('./RoiReportPdfDocument')
  ])

  const blob = await pdf(RoiReportPdfDocument({ input })).toBlob()
  const url = URL.createObjectURL(blob)
  try {
    const link = document.createElement('a')
    link.href = url
    link.download = buildRoiPdfFilename(input)
    document.body.appendChild(link)
    link.click()
    link.remove()
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
}
