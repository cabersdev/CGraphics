import { useEffect, useState, useCallback } from 'react';
import init, { compute_points_wasm, compute_expression_wasm } from '@cgraphics/math-engine';

export function useMathEngine() {
    const [ready, setReady] = useState(false)
    const [error, setError] = useState<Error | null>(null)

    useEffect(() => {
        init()
            .then(() => setReady(true))
            .catch((err) => {
                console.error('WASM initialization failed', err)
                setError(err as Error)
            })
    }, [])

    const computePoints = useCallback((...args: Parameters<typeof compute_points_wasm>) => {
        if (!ready) throw new Error('WASM engine not ready');
        return compute_points_wasm(...args);
    }, [ready]);

    const computeExpression = useCallback((...args: Parameters<typeof compute_expression_wasm>) => {
        if (!ready) throw new Error('WASM engine not ready');
        return compute_expression_wasm(...args);
    }, [ready]);

    return { ready, error, computePoints, computeExpression }
}