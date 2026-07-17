import { useEffect, useState } from 'react';
import init, { compute_points_wasm } from '@cgraphics/math-engine';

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

    return { ready, error, compute: compute_points_wasm }
}