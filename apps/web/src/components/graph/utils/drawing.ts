import type { PointData } from '../../../lib/math-engine'
import type { FunctionKind } from '../../../lib/expression'
import type { Viewport } from './transformations'

interface DrawingContext {
  ctx: CanvasRenderingContext2D
  width: number
  height: number
  viewport: Viewport
  toScreenX: (x: number) => number
  toScreenY: (y: number) => number
}

export interface PlottableFunction {
  expression: string
  color: string
  isVisible: boolean
  plotMode: 'continuous' | 'discrete'
  kind: FunctionKind
}

export interface PlotComputers {
  continuous: (expr: string, xMin: number, xMax: number, numPoints: number) => PointData[]
  discrete: (expr: string, xMin: number, xMax: number) => PointData[]
  derivative: (expr: string, xMin: number, xMax: number, numPoints: number) => PointData[]
  sequence: (expr: string, xMin: number, xMax: number) => PointData[]
  series: (expr: string, xMin: number, xMax: number) => PointData[]
}

const POINT_RADIUS = 5
const POINT_STROKE = 2
const GRID_DOT_RADIUS = 2.5
const MAX_GRID_DOTS = 2500
const TICK_LENGTH = 5
const MIN_LABEL_SPACING = 36
const AXIS_FONT = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'

function isPlottable(p: PointData): boolean {
  return Number.isFinite(p.x) && Number.isFinite(p.y)
}

function isVerticalJump(y0: number, y1: number, yRange: number): boolean {
  const span = yRange > 0 ? yRange : 1
  return Math.abs(y1 - y0) > span * 0.8
}

/** Nice tick positions (1, 2, 5 × 10ⁿ) — same logic as Desmos. */
function niceTickValues(min: number, max: number, targetCount = 10): number[] {
  if (min >= max) return []

  const span = max - min
  const rawStep = span / targetCount
  if (rawStep <= 0) return [min]

  const exponent = Math.floor(Math.log10(rawStep))
  const magnitude = Math.pow(10, exponent)
  const normalized = rawStep / magnitude

  let niceNormalized: number
  if (normalized <= 1) niceNormalized = 1
  else if (normalized <= 2) niceNormalized = 2
  else if (normalized <= 5) niceNormalized = 5
  else niceNormalized = 10

  const step = niceNormalized * magnitude
  const start = Math.ceil(min / step - 1e-10) * step
  const values: number[] = []

  for (let v = start; v <= max + step * 1e-6; v += step) {
    values.push(Math.abs(v) < 1e-12 ? 0 : v)
  }

  return values
}

function tickStep(values: number[]): number {
  return values.length >= 2 ? values[1] - values[0] : 1
}

function formatTickLabel(value: number, step: number): string {
  if (Math.abs(value) < 1e-12) return '0'
  if (step >= 1) return String(Math.round(value))

  const precision = Math.max(0, -Math.floor(Math.log10(step)))
  return parseFloat(value.toFixed(precision)).toString()
}

/** Desmos-style marker: filled circle with white outline. */
function drawPointMarker(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  color: string,
  radius = POINT_RADIUS,
) {
  ctx.beginPath()
  ctx.arc(sx, sy, radius, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = POINT_STROKE
  ctx.stroke()
}

export const drawGrid = ({ ctx, width, height, viewport, toScreenX, toScreenY }: DrawingContext) => {
  const { xMin, xMax, yMin, yMax } = viewport

  ctx.strokeStyle = '#e5e7eb'
  ctx.lineWidth = 0.5

  for (const x of niceTickValues(xMin, xMax)) {
    if (x === 0) continue
    const sx = toScreenX(x)
    ctx.beginPath()
    ctx.moveTo(sx, 0)
    ctx.lineTo(sx, height)
    ctx.stroke()
  }

  for (const y of niceTickValues(yMin, yMax)) {
    if (y === 0) continue
    const sy = toScreenY(y)
    ctx.beginPath()
    ctx.moveTo(0, sy)
    ctx.lineTo(width, sy)
    ctx.stroke()
  }
}

/** Small dots at grid intersections — graph-paper style like Desmos. */
export const drawGridPoints = ({
  ctx,
  viewport,
  toScreenX,
  toScreenY,
}: DrawingContext) => {
  const { xMin, xMax, yMin, yMax } = viewport
  const xTicks = niceTickValues(xMin, xMax)
  const yTicks = niceTickValues(yMin, yMax)

  if (xTicks.length * yTicks.length > MAX_GRID_DOTS) return

  const screenStepX =
    xTicks.length >= 2
      ? Math.abs(toScreenX(xTicks[1]) - toScreenX(xTicks[0]))
      : 0
  const screenStepY =
    yTicks.length >= 2
      ? Math.abs(toScreenY(yTicks[1]) - toScreenY(yTicks[0]))
      : 0
  if (screenStepX < 12 || screenStepY < 12) return

  ctx.fillStyle = '#cbd5e1'

  for (const x of xTicks) {
    for (const y of yTicks) {
      const sx = toScreenX(x)
      const sy = toScreenY(y)
      ctx.beginPath()
      ctx.arc(sx, sy, GRID_DOT_RADIUS, 0, Math.PI * 2)
      ctx.fill()
    }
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

/** Tick marks and numeric labels on axes — recalculated on every zoom/pan. */
export const drawAxisTicks = ({
  ctx,
  width,
  height,
  viewport,
  toScreenX,
  toScreenY,
}: DrawingContext) => {
  const { xMin, xMax, yMin, yMax } = viewport
  const xTicks = niceTickValues(xMin, xMax)
  const yTicks = niceTickValues(yMin, yMax)
  const xStep = tickStep(xTicks)
  const yStep = tickStep(yTicks)

  const xAxisCrosses = yMin < 0 && yMax > 0
  const yAxisCrosses = xMin < 0 && xMax > 0
  const xAxisY = xAxisCrosses ? 0 : yMin
  const yAxisX = yAxisCrosses ? 0 : xMin
  const xAxisScreenY = toScreenY(xAxisY)
  const yAxisScreenX = toScreenX(yAxisX)

  ctx.font = AXIS_FONT
  ctx.fillStyle = '#374151'
  ctx.strokeStyle = '#374151'
  ctx.lineWidth = 1

  // --- X-axis ticks & labels ---
  let prevLabelSx = -Infinity
  for (const x of xTicks) {
    const sx = toScreenX(x)
    if (sx < -TICK_LENGTH || sx > width + TICK_LENGTH) continue

    ctx.beginPath()
    ctx.moveTo(sx, xAxisScreenY - TICK_LENGTH)
    ctx.lineTo(sx, xAxisScreenY + TICK_LENGTH)
    ctx.stroke()

    if (Math.abs(sx - prevLabelSx) >= MIN_LABEL_SPACING) {
      ctx.textAlign = 'center'
      ctx.textBaseline = xAxisCrosses ? 'top' : 'bottom'
      const labelY = xAxisCrosses
        ? xAxisScreenY + TICK_LENGTH + 3
        : xAxisScreenY - TICK_LENGTH - 3
      ctx.fillText(formatTickLabel(x, xStep), sx, labelY)
      prevLabelSx = sx
    }
  }

  // --- Y-axis ticks & labels ---
  let prevLabelSy = -Infinity
  for (const y of yTicks) {
    const sy = toScreenY(y)
    if (sy < -TICK_LENGTH || sy > height + TICK_LENGTH) continue

    ctx.beginPath()
    ctx.moveTo(yAxisScreenX - TICK_LENGTH, sy)
    ctx.lineTo(yAxisScreenX + TICK_LENGTH, sy)
    ctx.stroke()

    if (Math.abs(sy - prevLabelSy) >= MIN_LABEL_SPACING) {
      ctx.textAlign = yAxisCrosses ? 'right' : 'left'
      ctx.textBaseline = 'middle'
      const labelX = yAxisCrosses
        ? yAxisScreenX - TICK_LENGTH - 5
        : yAxisScreenX + TICK_LENGTH + 5
      ctx.fillText(formatTickLabel(y, yStep), labelX, sy)
      prevLabelSy = sy
    }
  }
}

function drawContinuousCurve(
  ctx: CanvasRenderingContext2D,
  points: PointData[],
  color: string,
  yRange: number,
  toScreenX: (x: number) => number,
  toScreenY: (y: number) => number,
) {
  ctx.strokeStyle = color
  ctx.lineWidth = 2
  ctx.beginPath()

  let started = false
  let prevY: number | null = null

  for (const p of points) {
    if (!isPlottable(p)) {
      if (started) {
        ctx.stroke()
        ctx.beginPath()
      }
      started = false
      prevY = null
      continue
    }

    if (started && prevY !== null && isVerticalJump(prevY, p.y, yRange)) {
      ctx.stroke()
      ctx.beginPath()
      started = false
    }

    const sx = toScreenX(p.x)
    const sy = toScreenY(p.y)

    if (!started) {
      ctx.moveTo(sx, sy)
      started = true
    } else {
      ctx.lineTo(sx, sy)
    }

    prevY = p.y
  }

  if (started) {
    ctx.stroke()
  }
}

/** Polyline through discrete points with Desmos-style markers on each vertex. */
function drawPolylineWithMarkers(
  ctx: CanvasRenderingContext2D,
  points: PointData[],
  color: string,
  toScreenX: (x: number) => number,
  toScreenY: (y: number) => number,
) {
  const plottable = points.filter(isPlottable)
  if (plottable.length === 0) return

  ctx.strokeStyle = color
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(toScreenX(plottable[0].x), toScreenY(plottable[0].y))
  for (let i = 1; i < plottable.length; i++) {
    ctx.lineTo(toScreenX(plottable[i].x), toScreenY(plottable[i].y))
  }
  ctx.stroke()

  for (const p of plottable) {
    drawPointMarker(ctx, toScreenX(p.x), toScreenY(p.y), color)
  }
}

function drawDiscreteStems(
  ctx: CanvasRenderingContext2D,
  points: PointData[],
  color: string,
  viewport: Viewport,
  toScreenX: (x: number) => number,
  toScreenY: (y: number) => number,
  allowNegative = false,
) {
  const baselineY = viewport.yMin >= 0 ? viewport.yMin : 0
  const baseScreenY = toScreenY(baselineY)

  ctx.strokeStyle = color
  ctx.lineWidth = 2

  for (const p of points) {
    if (!isPlottable(p)) continue
    if (!allowNegative && p.y < 0) continue

    const sx = toScreenX(p.x)
    const sy = toScreenY(p.y)

    ctx.beginPath()
    ctx.moveTo(sx, baseScreenY)
    ctx.lineTo(sx, sy)
    ctx.stroke()

    drawPointMarker(ctx, sx, sy, color)
  }
}

export const drawFunctions = (
  ctx: CanvasRenderingContext2D,
  functions: PlottableFunction[],
  computers: PlotComputers,
  viewport: Viewport,
  toScreenX: (x: number) => number,
  toScreenY: (y: number) => number,
) => {
  const { xMin, xMax, yMin, yMax } = viewport
  const yRange = yMax - yMin

  functions.forEach((fn) => {
    if (!fn.isVisible) return

    let points: PointData[] = []

    switch (fn.kind) {
      case 'derivative':
        points = computers.derivative(fn.expression, xMin, xMax, 800)
        if (points.length === 0) return
        drawContinuousCurve(ctx, points, fn.color, yRange, toScreenX, toScreenY)
        break
      case 'sequence':
        points = computers.sequence(fn.expression, xMin, xMax)
        if (points.length === 0) return
        drawPolylineWithMarkers(ctx, points, fn.color, toScreenX, toScreenY)
        break
      case 'series':
        points = computers.series(fn.expression, xMin, xMax)
        if (points.length === 0) return
        drawPolylineWithMarkers(ctx, points, fn.color, toScreenX, toScreenY)
        break
      default:
        if (fn.plotMode === 'discrete') {
          points = computers.discrete(fn.expression, xMin, xMax)
          if (points.length === 0) return
          drawDiscreteStems(ctx, points, fn.color, viewport, toScreenX, toScreenY)
        } else {
          points = computers.continuous(fn.expression, xMin, xMax, 800)
          if (points.length === 0) return
          drawContinuousCurve(ctx, points, fn.color, yRange, toScreenX, toScreenY)
        }
    }
  })
}
