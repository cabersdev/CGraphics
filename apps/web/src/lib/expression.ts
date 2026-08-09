import {
  isDiscreteDistribution,
  type PointData,
} from './math-engine'

export type { PointData } from './math-engine'
export {
  normalizeFunctionExpression,
  normalizeSequenceExpression,
  parseIntegralExpression,
  MATH_SYNTAX,
} from './math-engine'
export type { IntegralRequest } from './math-engine'

export type PlotMode = 'continuous' | 'discrete'

export type FunctionKind = 'function' | 'derivative' | 'sequence' | 'series'

export const FUNCTION_KIND_LABELS: Record<FunctionKind, string> = {
  function: 'f(x)',
  derivative: "f'(x)",
  sequence: 'a(n)',
  series: 'Σ a(n)',
}

export function detectPlotMode(expr: string, kind: FunctionKind): PlotMode {
  if (kind === 'sequence') return 'discrete'
  if (kind === 'series') return 'continuous'
  return isDiscreteDistribution(expr) ? 'discrete' : 'continuous'
}

/** @deprecated Use PointData from @/lib/math-engine */
export type PlotPoint = PointData

/** @deprecated Use toPointData from @/lib/math-engine */
export { toPointData as normalizePlotPoints } from './math-engine'

/** @deprecated Use integerRangeFromViewport from @/lib/math-engine */
export { integerRangeFromViewport as discreteKRange } from './math-engine'
