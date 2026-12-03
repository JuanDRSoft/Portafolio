'use client'

import { calculateQuoteTotals, formatCurrency, formatDateSpanish } from '@/lib/quote'
import { QuoteData } from '@/types/tools'

interface QuotePreviewProps {
  data: QuoteData
}

export default function QuotePreview({ data }: QuotePreviewProps) {
  const totals = calculateQuoteTotals(data)
  const accent = /^#[0-9a-fA-F]{6}$/.test(data.accentColor) ? data.accentColor : '#2563EB'

  return (
    <div
      id="quote-print-sheet"
      className="relative bg-white text-slate-900 rounded-2xl shadow-2xl shadow-black/40 border border-slate-200 overflow-hidden"
    >
      {/* Franja superior con color de marca */}
      <div className="h-2 w-full" style={{ backgroundColor: accent }} />

      <div className="p-6 sm:p-9 space-y-6">
        {/* Encabezado Emisor + Datos del documento */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="space-y-1.5 max-w-md">
            {data.logoDataUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={data.logoDataUrl}
                alt={`Logo de ${data.issuer.name || 'la empresa'}`}
                className="max-h-14 max-w-[180px] object-contain mb-3"
              />
            )}
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              {data.issuer.name || 'Nombre de tu empresa'}
            </h2>
            {data.issuer.taxId && <p className="text-xs text-slate-600">{data.issuer.taxId}</p>}
            {data.issuer.address && (
              <p className="text-xs text-slate-600">{data.issuer.address}</p>
            )}
            {(data.issuer.email || data.issuer.phone) && (
              <p className="text-xs text-slate-600">
                {[data.issuer.email, data.issuer.phone].filter(Boolean).join(' · ')}
              </p>
            )}
            {data.issuer.website && (
              <p className="text-xs text-slate-500">{data.issuer.website}</p>
            )}
          </div>

          <div className="sm:text-right shrink-0">
            <p
              className="text-xs font-bold uppercase tracking-[0.18em]"
              style={{ color: accent }}
            >
              Cotización
            </p>
            <p className="mt-1 text-2xl font-extrabold text-slate-900 font-mono">
              {data.number || 'COT-001'}
            </p>
            <div className="mt-2.5 space-y-1 text-xs text-slate-600">
              <p>
                Emisión:{' '}
                <span className="font-semibold text-slate-900">
                  {formatDateSpanish(data.issueDate)}
                </span>
              </p>
              {data.validUntil && (
                <p>
                  Válida hasta:{' '}
                  <span className="font-semibold text-slate-900">
                    {formatDateSpanish(data.validUntil)}
                  </span>
                </p>
              )}
              <p>
                Moneda: <span className="font-semibold text-slate-900">{data.currency}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Asunto / Referencia */}
        {data.title && (
          <div
            className="rounded-lg bg-slate-50 px-4 py-3 border-l-4"
            style={{ borderLeftColor: accent }}
          >
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Asunto / Referencia
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">{data.title}</p>
          </div>
        )}

        {/* Cliente */}
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Cotización preparada para
          </p>
          <p className="mt-1 text-base font-bold text-slate-900">
            {data.client.name || 'Nombre del cliente'}
          </p>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
            {data.client.taxId && <span>{data.client.taxId}</span>}
            {data.client.email && <span>{data.client.email}</span>}
            {data.client.phone && <span>{data.client.phone}</span>}
          </div>
          {data.client.address && (
            <p className="mt-1 text-xs text-slate-500">{data.client.address}</p>
          )}
        </div>

        {/* Tabla de ítems */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr style={{ backgroundColor: accent }}>
                <th className="py-2.5 px-3 text-[11px] font-bold uppercase tracking-wider text-white rounded-l-lg">
                  Descripción
                </th>
                <th className="py-2.5 px-3 text-[11px] font-bold uppercase tracking-wider text-white text-right w-16">
                  Cant.
                </th>
                <th className="py-2.5 px-3 text-[11px] font-bold uppercase tracking-wider text-white text-right whitespace-nowrap">
                  Valor Unit.
                </th>
                <th className="py-2.5 px-3 text-[11px] font-bold uppercase tracking-wider text-white text-right rounded-r-lg whitespace-nowrap">
                  Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {data.items.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-slate-400">
                    Agrega al menos un producto o servicio para calcular la cotización.
                  </td>
                </tr>
              ) : (
                data.items.map((item, idx) => {
                  const qty = Math.max(0, Number(item.quantity) || 0)
                  const unit = Math.max(0, Number(item.unitPrice) || 0)
                  const lineTotal = qty * unit
                  return (
                    <tr key={item.id || idx} className={idx % 2 === 1 ? 'bg-slate-50/70' : ''}>
                      <td className="py-3 px-3 align-top">
                        <p className="font-semibold text-slate-900">
                          {item.description || 'Ítem sin descripción'}
                        </p>
                        {item.details && (
                          <p className="mt-0.5 text-[11px] text-slate-500 leading-relaxed whitespace-pre-line">
                            {item.details}
                          </p>
                        )}
                      </td>
                      <td className="py-3 px-3 text-right align-top text-slate-700 font-mono">
                        {qty}
                      </td>
                      <td className="py-3 px-3 text-right align-top text-slate-700 whitespace-nowrap font-mono">
                        {formatCurrency(unit, data.currency)}
                      </td>
                      <td className="py-3 px-3 text-right align-top font-semibold text-slate-900 whitespace-nowrap font-mono">
                        {formatCurrency(lineTotal, data.currency)}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Resumen de totales */}
        <div className="flex justify-end">
          <div className="w-full sm:w-72 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900 font-mono">
                {formatCurrency(totals.subtotal, data.currency)}
              </span>
            </div>

            {totals.discountAmount > 0 && (
              <div className="flex items-center justify-between text-slate-600">
                <span>
                  Descuento
                  {data.discountType === 'percent' ? ` (${data.discountValue}%)` : ''}
                </span>
                <span className="font-semibold text-red-600 font-mono">
                  -{formatCurrency(totals.discountAmount, data.currency)}
                </span>
              </div>
            )}

            {data.taxRate > 0 && (
              <div className="flex items-center justify-between text-slate-600">
                <span>
                  {data.taxLabel || 'IVA'} ({data.taxRate}%)
                </span>
                <span className="font-semibold text-slate-900 font-mono">
                  {formatCurrency(totals.taxAmount, data.currency)}
                </span>
              </div>
            )}

            <div className="pt-2.5 mt-2 border-t border-slate-300 flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900">Total ({data.currency})</span>
              <span className="text-lg font-extrabold font-mono" style={{ color: accent }}>
                {formatCurrency(totals.total, data.currency)}
              </span>
            </div>
          </div>
        </div>

        {/* Condiciones de pago y notas */}
        {(data.paymentTerms || data.notes) && (
          <div className="grid grid-cols-1 gap-3 pt-1">
            {data.paymentTerms && (
              <div className="rounded-xl border border-slate-200 p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Condiciones de pago
                </p>
                <p className="mt-1 text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                  {data.paymentTerms}
                </p>
              </div>
            )}
            {data.notes && (
              <div className="rounded-xl border border-slate-200 p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Notas y términos
                </p>
                <p className="mt-1 text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                  {data.notes}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Pie discreto */}
        {data.showBranding && (
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400">
            <span>Cotización generada con JuanDRSoft</span>
            <span>juandrsoft.com/herramientas/cotizador</span>
          </div>
        )}
      </div>
    </div>
  )
}
