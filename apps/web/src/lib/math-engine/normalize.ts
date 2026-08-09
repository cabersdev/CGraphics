import type { PointData } from './types'

/** Strip common function notation prefixes; expression uses variable `x`. */
export function normalizeFunctionExpression(raw: string): string {
  let expr = raw.trim()
  expr = expr.replace(/^f\s*\(\s*x\s*\)\s*=\s*/i, '')
  expr = expr.replace(/^y\s*=\s*/i, '')
  expr = expr.replace(/^f\s*\(\s*x\s*\)\s*$/i, 'x')
  return expr.trim()
}

/** Strip sequence notation; expression uses variable `n`. */
export function normalizeSequenceExpression(raw: string): string {
  let expr = raw.trim()
  expr = expr.replace(/^a\s*\(\s*n\s*\)\s*=\s*/i, '')
  expr = expr.replace(/^a_n\s*=\s*/i, '')
  return expr.trim()
}

const INTEGRAL_PATTERN =
  /^integral\s*\(\s*(.+)\s*,\s*([^,]+)\s*,\s*([^)]+)\s*\)$/i

export interface IntegralRequest {
  expr: string
  a: number
  b: number
}

/** Parse `integral(expr, a, b)` for definite integration. */
export function parseIntegralExpression(raw: string): IntegralRequest | null {
  const match = raw.trim().match(INTEGRAL_PATTERN)
  if (!match) return null

  const expr = normalizeFunctionExpression(match[1])
  const a = Number(match[2])
  const b = Number(match[3])

  if (!expr || !Number.isFinite(a) || !Number.isFinite(b)) return null
  return { expr, a, b }
}

const DISCRETE_DIST_PATTERN =
  /\b(Ber|Bernoulli|Bin|Binomial|Pois|Poisson|Geom|Geometric|Hyper|Hypergeometric)\s*\(/i

export function isDiscreteDistribution(expr: string): boolean {
  return DISCRETE_DIST_PATTERN.test(normalizeFunctionExpression(expr))
}

export function integerRangeFromViewport(
  xMin: number,
  xMax: number,
): { nMin: number; nMax: number } {
  return { nMin: Math.ceil(xMin), nMax: Math.floor(xMax) }
}

/** Convert WASM output to typed points; null y becomes NaN (plot gap). */
export function toPointData(data: unknown): PointData[] {
  if (!Array.isArray(data)) return []

  const points: PointData[] = []

  for (const item of data) {
    if (item == null || typeof item !== 'object') continue

    const record = item as Record<string, unknown>
    const x = Number(record.x)
    const rawY = record.y
    const y =
      rawY === null || rawY === undefined ? Number.NaN : Number(rawY)

    if (!Number.isFinite(x)) continue
    points.push({ x, y: Number.isNaN(y) ? Number.NaN : y })
  }

  return points
}
