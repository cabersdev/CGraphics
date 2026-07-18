import { useEffect, useRef, useState, type RefObject } from 'react'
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
  const dragStartRef = useRef({ screenX: 0, screenY: 0 })
  const viewportStartRef = useRef(viewport)

  const viewportRef = useRef(viewport)
  const toMathXRef = useRef(toMathX)
  const toMathYRef = useRef(toMathY)
  const setViewportRef = useRef(setViewport)
  const sizeRef = useRef({ width, height })

  viewportRef.current = viewport
  toMathXRef.current = toMathX
  toMathYRef.current = toMathY
  setViewportRef.current = setViewport
  sizeRef.current = { width, height }

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault()
    setIsDragging(true)
    dragStartRef.current = { screenX: e.clientX, screenY: e.clientY }
    viewportStartRef.current = viewportRef.current
  }

  useEffect(() => {
    if (!isDragging) return

    const handleMouseMove = (e: MouseEvent) => {
      const { width: w, height: h } = sizeRef.current
      if (w === 0 || h === 0) return

      const dx = e.clientX - dragStartRef.current.screenX
      const dy = e.clientY - dragStartRef.current.screenY
      const { xMin, xMax, yMin, yMax } = viewportStartRef.current

      const xRange = xMax - xMin
      const yRange = yMax - yMin
      const xShift = (-dx * xRange) / w
      const yShift = (dy * yRange) / h

      setViewportRef.current({
        xMin: xMin + xShift,
        xMax: xMax + xShift,
        yMin: yMin + yShift,
        yMax: yMax + yShift,
      })
    }

    const handleMouseUp = () => setIsDragging(false)

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()

      const { width: w, height: h } = sizeRef.current
      if (w === 0 || h === 0) return

      const zoomFactor = e.deltaY > 0 ? 1.1 : 0.9
      const rect = canvas.getBoundingClientRect()
      const scaleX = w / rect.width
      const scaleY = h / rect.height
      const canvasX = (e.clientX - rect.left) * scaleX
      const canvasY = (e.clientY - rect.top) * scaleY
      const mathX = toMathXRef.current(canvasX)
      const mathY = toMathYRef.current(canvasY)

      const { xMin, xMax, yMin, yMax } = viewportRef.current
      const xRange = (xMax - xMin) * zoomFactor
      const yRange = (yMax - yMin) * zoomFactor

      setViewportRef.current({
        xMin: mathX - xRange / 2,
        xMax: mathX + xRange / 2,
        yMin: mathY - yRange / 2,
        yMax: mathY + yRange / 2,
      })
    }

    canvas.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      canvas.removeEventListener('wheel', handleWheel)
    }
  }, [canvasRef, width, height])

  return {
    onMouseDown: handleMouseDown,
    onMouseLeave: () => setIsDragging(false),
  }
}
