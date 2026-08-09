/** A single point on the graph plane. */
export interface PointData {
  x: number
  y: number
}

/** Result of a scalar evaluation (expression or integral). */
export type ScalarResult = number

/** Error categories returned by the math engine. */
export type MathEngineErrorCode =
  | 'parse'
  | 'domain'
  | 'eval'
  | 'not_ready'
  | 'unknown'

export class MathEngineError extends Error {
  readonly code: MathEngineErrorCode

  constructor(code: MathEngineErrorCode, message: string) {
    super(message)
    this.name = 'MathEngineError'
    this.code = code
  }
}

export type MathResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: MathEngineError }

export interface XRange {
  xMin: number
  xMax: number
  /** Defaults to 800 when omitted. */
  numPoints?: number
}

export interface NRange {
  nMin: number
  nMax: number
}

/** Default number of samples for continuous plots. */
export const DEFAULT_NUM_POINTS = 800
