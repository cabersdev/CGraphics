/**
 * Normalizes user input into a meval-compatible expression in terms of x.
 * Handles common forms like "f(x) = x^2", "y = sin(x)", etc.
 */
export function normalizeFunctionExpression(raw: string): string {
  let expr = raw.trim()

  // f(x) = ... or f (x) = ...
  expr = expr.replace(/^f\s*\(\s*x\s*\)\s*=\s*/i, '')
  // y = ...
  expr = expr.replace(/^y\s*=\s*/i, '')
  // Leading "f(x)" without equals (user typed just the label)
  expr = expr.replace(/^f\s*\(\s*x\s*\)\s*$/i, 'x')

  return expr.trim()
}

export interface PlotPoint {
  x: number
  y: number
}

export function normalizePlotPoints(data: unknown): PlotPoint[] {
  if (!Array.isArray(data)) return []

  const points: PlotPoint[] = []

  for (const item of data) {
    if (item == null || typeof item !== 'object') continue

    const record = item as Record<string, unknown>
    const x = Number(record.x)
    const rawY = record.y
    const y =
      rawY === null || rawY === undefined
        ? Number.NaN
        : Number(rawY)

    if (!Number.isFinite(x)) continue

    // NaN y is kept so the renderer can insert gaps
    points.push({ x, y: Number.isNaN(y) ? Number.NaN : y })
  }

  return points
}
