import type { Viewport } from './transformations'

interface DrawingContext {
  ctx: CanvasRenderingContext2D
  width: number
  height: number
  viewport: Viewport
  toScreenX: (x: number) => number
  toScreenY: (y: number) => number
}

export const drawGrid = ({ ctx, width, height, viewport, toScreenX, toScreenY }: DrawingContext) => {
  const { xMin, xMax, yMin, yMax } = viewport

  ctx.strokeStyle = '#e5e7eb'
  ctx.lineWidth = 0.5

  const xStep = Math.pow(10, Math.floor(Math.log10((xMax - xMin) / 10)))
  for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
    if (x === 0) continue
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
}

export const drawAxes = ({ ctx, width, height, viewport, toScreenX, toScreenY }: DrawingContext) => {
  const { xMin, xMax, yMin, yMax } = viewport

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
}

export const drawFunctions = (
  ctx: CanvasRenderingContext2D,
  functions: { expression: string; color: string; isVisible: boolean }[],
  compute: (expr: string, xMin: number, xMax: number, numPoints: number) => any,
  viewport: Viewport,
  toScreenX: (x: number) => number,
  toScreenY: (y: number) => number,
) => {
  const { xMin, xMax } = viewport

  functions.forEach((fn) => {
    if (!fn.isVisible) return

    try {
      const points = compute(fn.expression, xMin, xMax, 800)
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
    } catch (err) {
      console.error(`Errore nel disegnare ${fn.expression}:`, err)
    }
  })
}