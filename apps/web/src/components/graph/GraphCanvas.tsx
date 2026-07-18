import { useEffect, useRef, useState } from "react";
import { useMathEngine } from "../../hooks/useMathEngine";
import { useAppStore } from "../../store/useAppStore";

export function GraphCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { ready, compute } = useMathEngine();

  // Global state
  const functions = useAppStore((state) => state.functions)
  const viewport = useAppStore((state) => state.viewport)

  // Dimensions of the canvas
  const [size, setSize] = useState({ width: 0, height: 0 })

  // Resize the canvas when the window is resized
  useEffect(() => {
    const resize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setSize({ 
          width: rect.width, 
          height: rect.height 
        })
      }
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, []);

  // Draw the graph
  useEffect(() => {
    if (!ready || !canvasRef.current || size.width === 0 || size.height === 0) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { xMin, xMax, yMin, yMax } = viewport
    const { width, height } = size

    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)

    const toScreenX = (x: number) => ((x - xMin) / (xMax - xMin)) * width
    const toScreenY = (y: number) => height -((y - yMin) / (yMax - yMin)) * height


    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 0.5

    const xStep = Math.pow(10, Math.floor(Math.log10((xMax - xMin) / 10)))
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
      if (x === 0) continue // l'asse X lo disegniamo dopo
      const sx = toScreenX(x)
      ctx.beginPath()
      ctx.moveTo(sx, 0)
      ctx.lineTo(sx, height)
      ctx.stroke()
    }

    const yStep = Math.pow(10, Math.floor(Math.log10((yMax - yMin) / 10)))
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
      if (y === 0) continue
      const sy = toScreenY(y)
      ctx.beginPath()
      ctx.moveTo(0, sy)
      ctx.lineTo(width, sy)
      ctx.stroke()
    }

    ctx.strokeStyle = '#000000'
    ctx.lineWidth = 1.5

    if (yMin < 0 && yMax > 0) {
      const sy = toScreenY(0)
      ctx.beginPath()
      ctx.moveTo(0, sy)
      ctx.lineTo(width, sy)
      ctx.stroke()
    }
    
    if (xMin < 0 && xMax > 0) {
      const sx = toScreenX(0)
      ctx.beginPath()
      ctx.moveTo(sx, 0)
      ctx.lineTo(sx, height)
      ctx.stroke()
    }

    functions.forEach((fn) => {
      if (!fn.isVisible) return

      try {
        const points = compute(fn.expression, xMin, xMax, 500)
        if (!Array.isArray(points) || points.length === 0) return

        ctx.strokeStyle = fn.color
        ctx.lineWidth = 2
        ctx.beginPath()

        let started = false
        for (const p of points) {
          if (!isFinite(p.x) || !isFinite(p.y)) {
            started = false
            continue
          }
          const sx = toScreenX(p.x)
          const sy = toScreenY(p.y)
          if (!started) {
            ctx.moveTo(sx, sy)
            started = true
          } else {
            ctx.lineTo(sx, sy)
          }
        }
        ctx.stroke()
      } catch (error) {
        console.error(`Error drawing function ${fn.expression}:`, error)
      }
    })
  }, [ready, viewport, size, functions, compute])

  return (
    <div ref={containerRef} className="w-full h-full bg-white">
      <canvas
        ref={canvasRef}
        width={size.width}
        height={size.height}
        className="w-full h-full"
      />
    </div>
  )
}