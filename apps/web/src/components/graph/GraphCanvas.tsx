import { useRef, useEffect } from 'react'
import { useMathEngine } from '../../hooks/useMathEngine'
import { useAppStore } from '../../store/useAppStore'
import { useCanvasResize } from './hooks/useCanvasResize'
import { useGraphInteractions } from './hooks/useGraphInteractions'
import { createTransformations } from './utils/transformations'
import { drawGrid, drawAxes, drawFunctions } from './utils/drawing'

export function GraphCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const { ready, compute } = useMathEngine()
  const functions = useAppStore((state) => state.functions)
  const viewport = useAppStore((state) => state.viewport)
  const setViewport = useAppStore((state) => state.setViewport)

  const { width, height } = useCanvasResize(containerRef)

  // Trasformazioni
  const { toScreenX, toScreenY, toMathX, toMathY } = createTransformations(viewport, width, height)

  // Interazioni (drag + zoom)
  const interactions = useGraphInteractions({
    canvasRef,
    viewport,
    setViewport,
    toMathX,
    toMathY,
    width,
    height,
  })

  // Disegno del grafico (effetto principale)
  useDrawGraph({
    canvasRef,
    ready,
    compute,
    functions,
    viewport,
    width,
    height,
    toScreenX,
    toScreenY,
  })

  return (
    <div ref={containerRef} className="w-full h-full bg-white relative">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
        onMouseDown={interactions.onMouseDown}
        onMouseLeave={interactions.onMouseLeave}
      />
    </div>
  )
}

// Hook interno per il disegno (o puoi estrarlo in un file a parte)
function useDrawGraph({
  canvasRef,
  ready,
  compute,
  functions,
  viewport,
  width,
  height,
  toScreenX,
  toScreenY,
}: any) {
  useEffect(() => {
    if (!ready || !canvasRef.current || width === 0 || height === 0) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Sfondo
    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)

    const drawingContext = { ctx, width, height, viewport, toScreenX, toScreenY }

    // Disegna griglia, assi e funzioni
    drawGrid(drawingContext)
    drawAxes(drawingContext)
    drawFunctions(ctx, functions, compute, viewport, toScreenX, toScreenY)

  }, [ready, compute, functions, viewport, width, height, toScreenX, toScreenY])
}