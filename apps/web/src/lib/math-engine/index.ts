export type {
  PointData,
  ScalarResult,
  MathEngineErrorCode,
  MathResult,
  XRange,
  NRange,
} from './types'

export { MathEngineError, DEFAULT_NUM_POINTS } from './types'
export { parseEngineError } from './errors'
export {
  normalizeFunctionExpression,
  normalizeSequenceExpression,
  parseIntegralExpression,
  isDiscreteDistribution,
  integerRangeFromViewport,
  toPointData,
} from './normalize'
export type { IntegralRequest } from './normalize'
export { MATH_SYNTAX } from './syntax'
export { MathEngineClient, mathEngine } from './client'
