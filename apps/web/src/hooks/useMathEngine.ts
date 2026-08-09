import { useEffect, useState, useCallback, useRef } from 'react';
import init, { compute_points_wasm, compute_expression_wasm } from '@cgraphics/math-engine';
import { normalizeFunctionExpression, normalizePlotPoints, type PlotPoint } from '../lib/expression';

let initPromise: Promise<void> | null = null;

function ensureWasmInit(): Promise<void> {
    if (!initPromise) {
        initPromise = init().then(() => undefined);
    }
    return initPromise;
}

export function useMathEngine() {
    const [ready, setReady] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const readyRef = useRef(false);

    useEffect(() => {
        ensureWasmInit()
            .then(() => {
                readyRef.current = true;
                setReady(true);
            })
            .catch((err) => {
                console.error('WASM initialization failed', err);
                setError(err as Error);
            });
    }, []);

    const computePoints = useCallback((
        expr: string,
        xMin: number,
        xMax: number,
        numPoints: number,
    ): PlotPoint[] => {
        if (!readyRef.current) return [];

        try {
            const normalized = normalizeFunctionExpression(expr);
            if (!normalized) return [];

            const raw = compute_points_wasm(normalized, xMin, xMax, numPoints);
            return normalizePlotPoints(raw);
        } catch (err) {
            console.error(`Failed to compute points for "${expr}":`, err);
            return [];
        }
    }, []);

    const computeExpression = useCallback((expr: string): number => {
        if (!readyRef.current) throw new Error('WASM engine not ready');
        const result = compute_expression_wasm(expr.trim());
        return typeof result === 'number' ? result : Number(result);
    }, []);

    return { ready, error, computePoints, computeExpression };
}
