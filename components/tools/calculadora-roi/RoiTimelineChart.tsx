'use client'

import { formatCurrency } from '@/lib/quote'
import { QuoteCurrency, RoiMonthPoint } from '@/types/tools'

interface RoiTimelineChartProps {
  timeline: RoiMonthPoint[]
  currency: QuoteCurrency
  paybackMonths: number | null
}

export default function RoiTimelineChart({
  timeline,
  currency,
  paybackMonths
}: RoiTimelineChartProps) {
  const values = timeline.map((p) => p.cumulativeNet)
  const maxVal = Math.max(...values, 1)
  const minVal = Math.min(...values, 0)
  const range = Math.max(maxVal - minVal, 1)

  const width = 560
  const height = 210
  const padTop = 20
  const padBottom = 30
  const padX = 16
  const chartHeight = height - padTop - padBottom
  const chartWidth = width - padX * 2

  const zeroY = padTop + ((maxVal - 0) / range) * chartHeight
  const barSlot = chartWidth / timeline.length
  const barWidth = Math.max(14, barSlot * 0.58)

  const breakevenMonthIndex =
    paybackMonths !== null ? Math.min(12, Math.ceil(paybackMonths)) : null

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-slate-200">
          Flujo neto acumulado (Mes 0 a Mes 12)
        </span>
        <div className="flex items-center gap-4 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-rose-500/80" />
            Inversión en recuperación
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
            Utilidad neta acumulada
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto block overflow-visible"
          role="img"
          aria-label="Gráfico de flujo de caja neto acumulado a 12 meses"
        >
          {/* Línea de equilibrio (0) */}
          <line
            x1={padX}
            y1={zeroY}
            x2={width - padX}
            y2={zeroY}
            stroke="#475569"
            strokeDasharray="4 4"
            strokeWidth="1"
          />
          <text
            x={padX}
            y={Math.max(12, zeroY - 5)}
            fill="#94A3B8"
            fontSize="9"
            fontFamily="monospace"
          >
            Equilibrio ($0)
          </text>

          {/* Barras mensuales */}
          {timeline.map((point, idx) => {
            const x = padX + idx * barSlot + (barSlot - barWidth) / 2
            const yVal = padTop + ((maxVal - point.cumulativeNet) / range) * chartHeight
            const isPositive = point.cumulativeNet >= 0
            const rectY = isPositive ? yVal : zeroY
            const rectH = Math.max(2, Math.abs(zeroY - yVal))
            const isBreakeven = breakevenMonthIndex === point.month && isPositive

            return (
              <g key={point.month}>
                <title>
                  {`Mes ${point.month}: ${formatCurrency(point.cumulativeNet, currency)}`}
                </title>
                <rect
                  x={x}
                  y={rectY}
                  width={barWidth}
                  height={rectH}
                  rx="4"
                  fill={isPositive ? (isBreakeven ? '#34D399' : '#10B981') : '#F43F5E'}
                  fillOpacity={isPositive ? 0.9 : 0.78}
                />
                {isBreakeven && (
                  <circle
                    cx={x + barWidth / 2}
                    cy={Math.max(8, rectY - 6)}
                    r="3.5"
                    fill="#38BDF8"
                  />
                )}
                <text
                  x={x + barWidth / 2}
                  y={height - 10}
                  textAnchor="middle"
                  fill={isBreakeven ? '#38BDF8' : '#64748B'}
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight={isBreakeven ? '700' : '400'}
                >
                  M{point.month}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="mt-2 pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
          <span>Mes 0: {formatCurrency(timeline[0]?.cumulativeNet ?? 0, currency)}</span>
          <span>Mes 6: {formatCurrency(timeline[6]?.cumulativeNet ?? 0, currency)}</span>
          <span className="text-emerald-300 font-semibold">
            Mes 12: {formatCurrency(timeline[12]?.cumulativeNet ?? 0, currency)}
          </span>
        </div>
      </div>
    </div>
  )
}
