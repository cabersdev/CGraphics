/**
 * WASM bridge — the only module that imports @cgraphics/math-engine.
 * All other app code should use this client or useMathEngine().
 */
import init, {
  compute_points_wasm,
  compute_discrete_points_wasm,
  compute_derivative_points_wasm,
  compute_integral_wasm,
  compute_sequence_points_wasm,
  compute_series_points_wasm,
  compute_expression_wasm,
} from '@cgraphics/math-engine'

import { assertReady, parseEngineError } from './errors'
import {
  normalizeFunctionExpression,
  normalizeSequenceExpression,
  parseIntegralExpression,
  integerRangeFromViewport,
  toPointData,
} from './normalize'
import {
  DEFAULT_NUM_POINTS,
  type NRange,
  type PointData,
  type ScalarResult,
  type XRange,
} from './types'

let initPromise: Promise<void> | null = null

export class MathEngineClient {
  private ready = false

  async init(): Promise<void> {
    if (this.ready) return
    if (!initPromise) {
      initPromise = init().then(() => undefined)
    }
    await initPromise
    this.ready = true
  }

  get isReady(): boolean {
    return this.ready
  }

  // --- Scalar ---

  computeScalar(raw: string): ScalarResult {
    assertReady(this.ready)

    try {
      const integral = parseIntegralExpression(raw)
      if (integral) {
        return this.computeIntegral(integral.expr, integral.a, integral.b)
      }

      const result = compute_expression_wasm(raw.trim())
      return typeof result === 'number' ? result : Number(result)
    } catch (err) {
      throw parseEngineError(err)
    }
  }

  computeIntegral(expr: string, a: number, b: number): ScalarResult {
    assertReady(this.ready)

    try {
      const normalized = normalizeFunctionExpression(expr)
      return compute_integral_wasm(normalized, a, b)
    } catch (err) {
      throw parseEngineError(err)
    }
  }

  // --- Point sets ---

  computePoints(expr: string, range: XRange): PointData[] {
    assertReady(this.ready)

    try {
      const normalized = normalizeFunctionExpression(expr)
      if (!normalized) return []

      const numPoints = range.numPoints ?? DEFAULT_NUM_POINTS
      const raw = compute_points_wasm(
        normalized,
        range.xMin,
        range.xMax,
        numPoints,
      )
      return toPointData(raw)
    } catch (err) {
      throw parseEngineError(err)
    }
  }

  computeDerivativePoints(expr: string, range: XRange): PointData[] {
    assertReady(this.ready)

    try {
      const normalized = normalizeFunctionExpression(expr)
      if (!normalized) return []

      const numPoints = range.numPoints ?? DEFAULT_NUM_POINTS
      const raw = compute_derivative_points_wasm(
        normalized,
        range.xMin,
        range.xMax,
        numPoints,
      )
      return toPointData(raw)
    } catch (err) {
      throw parseEngineError(err)
    }
  }

  computeSequence(expr: string, range: NRange): PointData[] {
    assertReady(this.ready)

    try {
      const normalized = normalizeSequenceExpression(expr)
      if (!normalized) return []

      const raw = compute_sequence_points_wasm(
        normalized,
        range.nMin,
        range.nMax,
      )
      return toPointData(raw)
    } catch (err) {
      throw parseEngineError(err)
    }
  }

  /** Sequence over integer indices visible in the viewport x-range. */
  computeSequenceFromViewport(
    expr: string,
    xMin: number,
    xMax: number,
  ): PointData[] {
    const { nMin, nMax } = integerRangeFromViewport(xMin, xMax)
    if (nMin > nMax) return []
    return this.computeSequence(expr, { nMin, nMax })
  }

  computeSeries(expr: string, range: NRange): PointData[] {
    assertReady(this.ready)

    try {
      const normalized = normalizeSequenceExpression(expr)
      if (!normalized) return []

      const raw = compute_series_points_wasm(
        normalized,
        range.nMin,
        range.nMax,
      )
      return toPointData(raw)
    } catch (err) {
      throw parseEngineError(err)
    }
  }

  computeSeriesFromViewport(
    expr: string,
    xMin: number,
    xMax: number,
  ): PointData[] {
    const { nMin, nMax } = integerRangeFromViewport(xMin, xMax)
    if (nMin > nMax) return []
    return this.computeSeries(expr, { nMin, nMax })
  }

  /** PMF and other discrete distributions sampled at integer k in the viewport. */
  computeDiscretePoints(expr: string, xMin: number, xMax: number): PointData[] {
    assertReady(this.ready)

    try {
      const normalized = normalizeFunctionExpression(expr)
      if (!normalized) return []

      const { nMin, nMax } = integerRangeFromViewport(xMin, xMax)
      if (nMin > nMax) return []

      const raw = compute_discrete_points_wasm(normalized, nMin, nMax)
      return toPointData(raw)
    } catch (err) {
      throw parseEngineError(err)
    }
  }
}

/** Shared singleton used by the React hook. */
export const mathEngine = new MathEngineClient()
