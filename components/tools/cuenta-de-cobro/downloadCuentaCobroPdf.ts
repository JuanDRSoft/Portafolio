import { buildCuentaCobroPdfFilename } from '@/lib/cuenta-cobro'
import { CuentaCobroData } from '@/types/tools'

export async function downloadCuentaCobroPdf(data: CuentaCobroData): Promise<void> {
  const [{ pdf }, { default: CuentaCobroPdfDocument }] = await Promise.all([
    import('@react-pdf/renderer'),
    import('./CuentaCobroPdfDocument')
  ])

  const blob = await pdf(CuentaCobroPdfDocument({ data })).toBlob()
  const url = URL.createObjectURL(blob)
  try {
    const link = document.createElement('a')
    link.href = url
    link.download = buildCuentaCobroPdfFilename(data)
    document.body.appendChild(link)
    link.click()
    link.remove()
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
}
