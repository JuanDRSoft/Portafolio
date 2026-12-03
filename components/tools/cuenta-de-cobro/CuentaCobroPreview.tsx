'use client'

import {
  amountToSpanishWords,
  calculateCuentaCobroTotals,
  formatLongDateSpanish
} from '@/lib/cuenta-cobro'
import { formatCurrency } from '@/lib/quote'
import { CuentaCobroData } from '@/types/tools'

interface CuentaCobroPreviewProps {
  data: CuentaCobroData
}

export default function CuentaCobroPreview({ data }: CuentaCobroPreviewProps) {
  const totals = calculateCuentaCobroTotals(data)
  const accent = /^#[0-9a-fA-F]{6}$/.test(data.accentColor) ? data.accentColor : '#0F172A'
  const amountInWords = amountToSpanishWords(totals.netTotal, data.currency)

  return (
    <div
      id="document-print-sheet"
      className="relative bg-white text-slate-900 rounded-2xl shadow-2xl shadow-black/40 border border-slate-200 overflow-hidden"
    >
      {/* Franja superior */}
      <div className="h-2 w-full" style={{ backgroundColor: accent }} />

      <div className="p-6 sm:p-9 space-y-6">
        {/* Encabezado: Ciudad, fecha, logo y consecutivo */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            {data.logoDataUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={data.logoDataUrl}
                alt={`Logo de ${data.issuer.fullName || 'prestador'}`}
                className="max-h-12 max-w-[160px] object-contain mb-2"
              />
            )}
            <p className="text-xs text-slate-600">
              {[data.city, formatLongDateSpanish(data.issueDate)].filter(Boolean).join(', ')}
            </p>
            {data.dueDate && (
              <p className="text-[11px] text-slate-500">
                Fecha sugerida de pago:{' '}
                <span className="font-semibold text-slate-700">
                  {formatLongDateSpanish(data.dueDate)}
                </span>
              </p>
            )}
          </div>

          <div className="sm:text-right">
            <p
              className="text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{ color: accent }}
            >
              Cuenta de Cobro
            </p>
            <p className="mt-0.5 text-2xl font-extrabold text-slate-900 font-mono">
              N.º {data.number || 'CC-001'}
            </p>
          </div>
        </div>

        {/* Bloque formal colombiano: CLIENTE DEBE A PRESTADOR LA SUMA DE */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5 text-center space-y-3">
          <div>
            <p className="text-base sm:text-lg font-extrabold text-slate-900 uppercase tracking-tight">
              {data.client.name || 'NOMBRE O RAZÓN SOCIAL DEL CLIENTE'}
            </p>
            {(data.client.taxId || data.client.city) && (
              <p className="text-xs text-slate-600 mt-0.5">
                {[data.client.taxId, data.client.city].filter(Boolean).join(' · ')}
              </p>
            )}
          </div>

          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-slate-300" />
            <span
              className="text-[11px] font-extrabold uppercase tracking-[0.22em]"
              style={{ color: accent }}
            >
              DEBE A
            </span>
            <span className="h-px w-10 bg-slate-300" />
          </div>

          <div>
            <p className="text-base sm:text-lg font-extrabold text-slate-900 uppercase tracking-tight">
              {data.issuer.fullName || 'TU NOMBRE COMPLETO'}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              {[
                data.issuer.documentNumber
                  ? `${data.issuer.documentType} ${data.issuer.documentNumber}`
                  : '',
                data.issuer.rut
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>

          <div className="pt-3 border-t border-slate-200/90">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
              LA SUMA DE
            </p>
            <p className="mt-1 text-2xl sm:text-3xl font-extrabold font-mono" style={{ color: accent }}>
              {formatCurrency(totals.netTotal, data.currency)}{' '}
              <span className="text-xs font-semibold text-slate-500">{data.currency}</span>
            </p>
            <p className="mt-1 text-[11px] font-semibold text-slate-700 tracking-wide">
              ({amountInWords})
            </p>
          </div>
        </div>

        {/* Concepto / Tabla de servicios */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
            Por concepto de
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr style={{ backgroundColor: accent }}>
                  <th className="py-2.5 px-3 text-[11px] font-bold uppercase tracking-wider text-white rounded-l-lg">
                    Descripción del servicio
                  </th>
                  <th className="py-2.5 px-3 text-[11px] font-bold uppercase tracking-wider text-white text-right w-14">
                    Cant.
                  </th>
                  <th className="py-2.5 px-3 text-[11px] font-bold uppercase tracking-wider text-white text-right whitespace-nowrap">
                    Valor Unit.
                  </th>
                  <th className="py-2.5 px-3 text-[11px] font-bold uppercase tracking-wider text-white text-right rounded-r-lg whitespace-nowrap">
                    Subtotal
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {data.items.map((item, idx) => {
                  const qty = Math.max(0, Number(item.quantity) || 0)
                  const unit = Math.max(0, Number(item.unitPrice) || 0)
                  const lineTotal = qty * unit
                  return (
                    <tr key={item.id || idx} className={idx % 2 === 1 ? 'bg-slate-50/70' : ''}>
                      <td className="py-3 px-3 align-top">
                        <p className="font-semibold text-slate-900">
                          {item.description || 'Concepto de servicio'}
                        </p>
                        {item.details && (
                          <p className="mt-0.5 text-[11px] text-slate-500 leading-relaxed whitespace-pre-line">
                            {item.details}
                          </p>
                        )}
                      </td>
                      <td className="py-3 px-3 text-right align-top font-mono text-slate-700">
                        {qty}
                      </td>
                      <td className="py-3 px-3 text-right align-top font-mono text-slate-700 whitespace-nowrap">
                        {formatCurrency(unit, data.currency)}
                      </td>
                      <td className="py-3 px-3 text-right align-top font-mono font-semibold text-slate-900 whitespace-nowrap">
                        {formatCurrency(lineTotal, data.currency)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Totales (muestra retención solo si aplica) */}
          <div className="mt-3 flex justify-end">
            <div className="w-full sm:w-72 rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-mono font-semibold text-slate-900">
                  {formatCurrency(totals.subtotal, data.currency)}
                </span>
              </div>
              {data.retentionRate > 0 && (
                <div className="flex items-center justify-between text-slate-600">
                  <span>
                    {data.retentionLabel || 'Retención'} ({data.retentionRate}%)
                  </span>
                  <span className="font-mono font-semibold text-red-600">
                    -{formatCurrency(totals.retentionAmount, data.currency)}
                  </span>
                </div>
              )}
              <div className="pt-2 border-t border-slate-300 flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">Total a pagar</span>
                <span className="text-base font-extrabold font-mono" style={{ color: accent }}>
                  {formatCurrency(totals.netTotal, data.currency)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Datos bancarios para transferencia */}
        {(data.bank.bankName || data.bank.accountNumber) && (
          <div
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 border-l-4"
            style={{ borderLeftColor: accent }}
          >
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Datos para realizar el pago / transferencia
            </p>
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              {data.bank.bankName && (
                <p>
                  Entidad: <strong className="text-slate-900">{data.bank.bankName}</strong>
                </p>
              )}
              {data.bank.accountType && (
                <p>
                  Tipo: <strong className="text-slate-900">{data.bank.accountType}</strong>
                </p>
              )}
              {data.bank.accountNumber && (
                <p>
                  Número / Llave:{' '}
                  <strong className="font-mono text-slate-900">{data.bank.accountNumber}</strong>
                </p>
              )}
              {data.bank.accountHolder && (
                <p>
                  Titular: <strong className="text-slate-900">{data.bank.accountHolder}</strong>
                </p>
              )}
            </div>
          </div>
        )}

        {/* Declaración tributaria (persona natural) */}
        {data.includeTaxDeclaration && data.taxDeclarationText.trim() && (
          <div className="rounded-xl border border-slate-200 p-3.5 text-[11px] text-slate-600 leading-relaxed">
            <p className="font-bold uppercase tracking-wider text-[10px] text-slate-500 mb-1">
              Declaración tributaria
            </p>
            <p className="whitespace-pre-line">{data.taxDeclarationText}</p>
          </div>
        )}

        {/* Notas adicionales */}
        {data.notes.trim() && (
          <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
            <strong className="text-slate-800">Observaciones: </strong>
            {data.notes}
          </p>
        )}

        {/* Firma del cobrador */}
        <div className="pt-6">
          <p className="text-xs text-slate-600 mb-4">Atentamente,</p>
          <div className="max-w-xs">
            <div className="h-16 flex items-end pb-1">
              {data.signatureDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={data.signatureDataUrl}
                  alt={`Firma de ${data.issuer.fullName}`}
                  className="max-h-16 max-w-[220px] object-contain"
                />
              ) : (
                <span className="text-[11px] italic text-slate-300">Espacio para firma</span>
              )}
            </div>
            <div className="border-t border-slate-400 pt-2 space-y-0.5 text-xs">
              <p className="font-bold text-slate-900">
                {data.issuer.fullName || 'Nombre del prestador'}
              </p>
              {data.issuer.documentNumber && (
                <p className="text-slate-600">
                  {data.issuer.documentType} {data.issuer.documentNumber}
                  {data.issuer.rut ? ` · ${data.issuer.rut}` : ''}
                </p>
              )}
              {(data.issuer.phone || data.issuer.email) && (
                <p className="text-[11px] text-slate-500">
                  {[data.issuer.phone, data.issuer.email].filter(Boolean).join(' · ')}
                </p>
              )}
              {data.issuer.address && (
                <p className="text-[11px] text-slate-500">
                  {[data.issuer.address, data.issuer.city].filter(Boolean).join(' — ')}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Pie discreto */}
        {data.showBranding && (
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400">
            <span>Cuenta de cobro generada con JuanDRSoft</span>
            <span>juandrsoft.com/herramientas/cuenta-de-cobro</span>
          </div>
        )}
      </div>
    </div>
  )
}
