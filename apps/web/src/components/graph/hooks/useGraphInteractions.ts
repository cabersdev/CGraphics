import { useState, type RefObject } from 'react'
import type { Viewport } from '../utils/transformations'

interface UseGraphInteractionsProps {
  canvasRef: RefObject<HTMLCanvasElement | null>
  viewport: Viewport
  setViewport: (newViewport: Partial<Viewport>) => void
  toMathX: (screenX: number) => number
  toMathY: (screenY: number) => number
  width: number
  height: number
}

export const useGraphInteractions = ({
  canvasRef,
  viewport,
  setViewport,
  toMathX,
  toMathY,
  width,
  height,
}: UseGraphInteractionsProps) => {
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ screenX: 0, screenY: 0 })
  const [viewportStart, setViewportStart] = useState(viewport)

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true)
    setDragStart({ screenX: e.clientX, screenY: e.clientY })
    setViewportStart(viewport)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return
    const dx = e.clientX - dragStart.screenX
    const dy = e.clientY - dragStart.screenY

    const xRange = viewportStart.xMax - viewportStart.xMin
    const yRange = viewportStart.yMax - viewportStart.yMin
    const xShift = -dx * xRange / width
    const yShift = dy * yRange / height

    setViewport({
      xMin: viewportStart.xMin + xShift,
      xMax: viewportStart.xMax + xShift,
      yMin: viewportStart.yMin + yShift,
      yMax: viewportStart.yMax + yShift,
    })
  }

  const handleMouseUp = () => setIsDragging(false)
  const handleMouseLeave = () => setIsDragging(false)

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? 0.9 : 1.1
    const factor = 1 / delta

    const rect = canvasRef.current!.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const mathX = toMathX(mouseX)
    const mathY = toMathY(mouseY)

    const xRange = (viewport.xMax - viewport.xMin) * factor
    const yRange = (viewport.yMax - viewport.yMin) * factor

    setViewport({
      xMin: mathX - xRange / 2,
      xMax: mathX + xRange / 2,
      yMin: mathY - yRange / 2,
      yMax: mathY + yRange / 2,
    })
  }

  return {
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleMouseLeave,
    handleWheel,
  }
}