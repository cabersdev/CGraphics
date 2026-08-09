import { useRef, useEffect, useMemo } from 'react'
import { useMathEngine } from '../../hooks/useMathEngine'
import { useAppStore } from '../../store/useAppStore'
import { useCanvasResize } from './hooks/useCanvasResize'
import { useGraphInteractions } from './hooks/useGraphInteractions'
import { createTransformations } from './utils/transformations'
import { drawGrid, drawGridPoints, drawAxes, drawAxisTicks, drawFunctions } from './utils/drawing'
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'
import { Button } from '../ui/button'

const DEFAULT_VIEWPORT = {
  xMin: -10,
  xMax: 10,
  yMin: -10,
  yMax: 10,
}

export function GraphCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const {
    ready,
    computePoints,
    computeDiscretePoints,
    computeDerivativePoints,
    computeSequence,
    computeSeries,
  } = useMathEngine()
  const functions = useAppStore((state) => state.functions)
  const viewport = useAppStore((state) => state.viewport)
  const setViewport = useAppStore((state) => state.setViewport)

  const { width, height } = useCanvasResize(containerRef)

  const { toScreenX, toScreenY, toMathX, toMathY } = useMemo(
    () => createTransformations(viewport, width, height),
    [viewport, width, height],
  )

  // Interactions (drag + zoom)
  const interactions = useGraphInteractions({
    canvasRef,
    viewport,
    setViewport,
    toMathX,
    toMathY,
    width,
    height,
  })

  const handleZoomIn = () => {
    const factor = 0.8 // 20% zoom in
    const xRange = (viewport.xMax - viewport.xMin) * factor
    const yRange = (viewport.yMax - viewport.yMin) * factor

    const cx = (viewport.xMax + viewport.xMin) / 2
    const cy = (viewport.yMax + viewport.yMin) / 2

    setViewport({
      xMin: cx - xRange / 2,
      xMax: cx + xRange / 2,
      yMin: cy - yRange / 2,
      yMax: cy + yRange / 2,
    })
  }
  
  const handleZoomOut = () => {
    const factor = 1.25 // 25% zoom out
    const xRange = (viewport.xMax - viewport.xMin) * factor
    const yRange = (viewport.yMax - viewport.yMin) * factor

    const cx = (viewport.xMax + viewport.xMin) / 2
    const cy = (viewport.yMax + viewport.yMin) / 2
    
    setViewport({
      xMin: cx - xRange / 2,
      xMax: cx + xRange / 2,
      yMin: cy - yRange / 2,
      yMax: cy + yRange / 2,
    })
  }

  const handleResetView = () => {
    setViewport(DEFAULT_VIEWPORT)
  } 

  // Drawing the graph (main effect)
  useDrawGraph({
    canvasRef,
    ready,
    computePoints,
    computeDiscretePoints,
    computeDerivativePoints,
    computeSequence,
    computeSeries,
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
      <div className="absolute top-2 right-2 flex flex-col gap-2">
        <div className="flex flex-row gap-2">
        <Button 
          variant="secondary"
          size="icon"
          className="h-9 w-9 rounded-full shadow-md bg-white/90 backdrop-blur hover:bg-white"
          onClick={handleZoomIn}
          title="Zoom In"
        >
          <ZoomIn></ZoomIn>
        </Button>
        <Button 
          variant="secondary"
          size="icon"
          className="h-9 w-9 rounded-full shadow-md bg-white/90 backdrop-blur hover:bg-white"
          onClick={handleZoomOut}
          title="Zoom out"
        >
          <ZoomOut></ZoomOut>
        </Button>
        <Button 
          variant="secondary"
          size="icon"
          className="h-9 w-9 rounded-full shadow-md bg-white/90 backdrop-blur hover:bg-white"
          onClick={handleResetView}
          title="Reset view"
        >
          <RotateCcw></RotateCcw>
        </Button>
        </div>
      </div>
    </div>
  )
}

// Hook for drawing (you can extract it in a separate file)
function useDrawGraph({
  canvasRef,
  ready,
  computePoints,
  computeDiscretePoints,
  computeDerivativePoints,
  computeSequence,
  computeSeries,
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

    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)

    const drawingContext = { ctx, width, height, viewport, toScreenX, toScreenY }

    drawGrid(drawingContext)
    drawGridPoints(drawingContext)
    drawAxes(drawingContext)
    drawAxisTicks(drawingContext)
    drawFunctions(
      ctx,
      functions,
      {
        continuous: computePoints,
        discrete: computeDiscretePoints,
        derivative: computeDerivativePoints,
        sequence: computeSequence,
        series: computeSeries,
      },
      viewport,
      toScreenX,
      toScreenY,
    )

  }, [
    ready,
    computePoints,
    computeDiscretePoints,
    computeDerivativePoints,
    computeSequence,
    computeSeries,
    functions,
    viewport,
    width,
    height,
    toScreenX,
    toScreenY,
  ])
}