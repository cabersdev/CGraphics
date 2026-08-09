import { MathEngineError, type MathEngineErrorCode } from './types'

export function parseEngineError(err: unknown): MathEngineError {
  if (err instanceof MathEngineError) return err

  const message =
    err instanceof Error ? err.message : typeof err === 'string' ? err : 'Unknown error'

  const code = classifyErrorMessage(message)
  return new MathEngineError(code, message)
}

function classifyErrorMessage(message: string): MathEngineErrorCode {
  if (message.includes('not ready')) return 'not_ready'
  if (message.startsWith('Invalid expression')) return 'parse'
  if (message.startsWith('Domain error')) return 'domain'
  if (message.startsWith('Evaluation error')) return 'eval'
  return 'unknown'
}

export function assertReady(ready: boolean): void {
  if (!ready) {
    throw new MathEngineError('not_ready', 'Math engine is not ready')
  }
}
