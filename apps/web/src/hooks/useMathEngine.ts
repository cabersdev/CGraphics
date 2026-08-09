import { useEffect, useState, useCallback } from 'react'
import {
  mathEngine,
  parseEngineError,
  MathEngineError,
  DEFAULT_NUM_POINTS,
  type PointData,
  type ScalarResult,
} from '../lib/math-engine'

export type { PointData, ScalarResult, MathEngineError }

/**
 * React hook exposing the math engine API.
 * Components should use this hook — never import @cgraphics/math-engine directly.
 */
export function useMathEngine() {
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<MathEngineError | null>(null)

  useEffect(() => {
    mathEngine
      .init()
      .then(() => setReady(true))
      .catch((err) => {
        const engineError = parseEngineError(err)
        console.error('Math engine initialization failed', engineError)
        setError(engineError)
      })
  }, [])

  const computeScalar = useCallback((expr: string): ScalarResult => {
    return mathEngine.computeScalar(expr)
  }, [])

  const computeIntegral = useCallback(
    (expr: string, a: number, b: number): ScalarResult => {
      return mathEngine.computeIntegral(expr, a, b)
    },
    [],
  )

  const computePoints = useCallback(
    (
      expr: string,
      xMin: number,
      xMax: number,
      numPoints = DEFAULT_NUM_POINTS,
    ): PointData[] => {
      if (!ready) return []
      try {
        return mathEngine.computePoints(expr, { xMin, xMax, numPoints })
      } catch (err) {
        console.error(parseEngineError(err))
        return []
      }
    },
    [ready],
  )

  const computeDerivativePoints = useCallback(
    (
      expr: string,
      xMin: number,
      xMax: number,
      numPoints = DEFAULT_NUM_POINTS,
    ): PointData[] => {
      if (!ready) return []
      try {
        return mathEngine.computeDerivativePoints(expr, {
          xMin,
          xMax,
          numPoints,
        })
      } catch (err) {
        console.error(parseEngineError(err))
        return []
      }
    },
    [ready],
  )

  const computeSequence = useCallback(
    (expr: string, xMin: number, xMax: number): PointData[] => {
      if (!ready) return []
      try {
        return mathEngine.computeSequenceFromViewport(expr, xMin, xMax)
      } catch (err) {
        console.error(parseEngineError(err))
        return []
      }
    },
    [ready],
  )

  const computeSeries = useCallback(
    (expr: string, xMin: number, xMax: number): PointData[] => {
      if (!ready) return []
      try {
        return mathEngine.computeSeriesFromViewport(expr, xMin, xMax)
      } catch (err) {
        console.error(parseEngineError(err))
        return []
      }
    },
    [ready],
  )

  const computeDiscretePoints = useCallback(
    (expr: string, xMin: number, xMax: number): PointData[] => {
      if (!ready) return []
      try {
        return mathEngine.computeDiscretePoints(expr, xMin, xMax)
      } catch (err) {
        console.error(parseEngineError(err))
        return []
      }
    },
    [ready],
  )

  return {
    ready,
    error,
    computeScalar,
    computeIntegral,
    computePoints,
    computeDerivativePoints,
    computeSequence,
    computeSeries,
    computeDiscretePoints,
  }
}
