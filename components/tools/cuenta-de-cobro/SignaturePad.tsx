'use client'

import { Eraser, ImagePlus, PenTool, Trash2 } from 'lucide-react'
import { ChangeEvent, PointerEvent, useRef, useState } from 'react'
import { processLogoFile } from '@/lib/quote'

interface SignaturePadProps {
  value: string | null
  onChange: (dataUrl: string | null) => void
  onError?: (message: string) => void
}

export default function SignaturePad({ value, onChange, onError }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [hasStroke, setHasStroke] = useState(false)

  const getPoint = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    }
  }

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    canvas.setPointerCapture(e.pointerId)
    const { x, y } = getPoint(e)
    ctx.strokeStyle = '#0F172A'
    ctx.lineWidth = 3.2
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(x, y)
    setIsDrawing(true)
    setHasStroke(true)
  }

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const { x, y } = getPoint(e)
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const handlePointerUp = () => {
    if (!isDrawing) return
    setIsDrawing(false)
    const canvas = canvasRef.current
    if (canvas) {
      onChange(canvas.toDataURL('image/png'))
    }
  }

  const handleClearCanvas = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    setHasStroke(false)
    onChange(null)
  }

  const handleUploadImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const dataUrl = await processLogoFile(file)
      onChange(dataUrl)
    } catch (err) {
      onError?.(err instanceof Error ? err.message : 'No se pudo cargar la imagen de firma.')
    } finally {
      e.target.value = ''
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
          <PenTool className="w-3.5 h-3.5 text-cyan-400" />
          Dibuja tu firma o sube una imagen
        </span>
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            onChange={handleUploadImage}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-xs font-medium cursor-pointer"
          >
            <ImagePlus className="w-3.5 h-3.5 text-blue-400" />
            <span>Subir firma</span>
          </button>
          {(value || hasStroke) && (
            <button
              type="button"
              onClick={handleClearCanvas}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-300 text-xs font-medium cursor-pointer"
            >
              {value && !hasStroke ? (
                <Trash2 className="w-3.5 h-3.5" />
              ) : (
                <Eraser className="w-3.5 h-3.5" />
              )}
              <span>Limpiar</span>
            </button>
          )}
        </div>
      </div>

      {/* Lienzo blanco para dibujar (contraste óptimo para PDF) */}
      <div className="relative rounded-xl border border-slate-700 bg-white overflow-hidden">
        <canvas
          ref={canvasRef}
          width={560}
          height={150}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-32 touch-none cursor-crosshair block"
        />
        {!hasStroke && !value && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs text-slate-400">
            Firma aquí con el mouse o con el dedo
          </div>
        )}
        {!hasStroke && value && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white/95 p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt="Firma guardada"
              className="max-h-24 max-w-full object-contain"
            />
          </div>
        )}
      </div>
    </div>
  )
}
