# Math Engine — Syntax Reference

This document describes the expression syntax accepted by the CGraphics math engine.
The web app talks to the engine through `useMathEngine()` / `@/lib/math-engine` and does not depend on the underlying parser implementation.

## Variables

| Variable | Used for |
|---|---|
| `x` | Functions `f(x)`, derivatives, PDFs, integrals |
| `n` | Sequences `a(n)` and series terms |

## Operators

`+` `-` `*` `/` `^` `(` `)`

## Constants

`pi` `e` `phi` `tau`

## Elementary functions

`exp` `ln` `log` `log2` `log10` `sqrt` `cbrt` `pow`

Trigonometric: `sin` `cos` `tan` `cot` `sec` `csc`

Inverse trig: `asin` / `arcsin` `acos` / `arccos` `atan` / `arctan`

Hyperbolic: `sinh` `cosh` `tanh` `asinh` `acosh` `atanh`

## Discrete distributions (PMF)

| Distribution | Syntax |
|---|---|
| Bernoulli | `Ber(p, k)` or `Bernoulli(p, k)` |
| Binomial | `Bin(n, p, k)` or `Binomial(n, p, k)` |
| Poisson | `Pois(λ, k)` or `Poisson(λ, k)` |
| Geometric | `Geom(p, k)` — k ≥ 1 |
| Hypergeometric | `Hyper(N, K, n, k)` |

Plot with `x` as `k`: e.g. `Bin(10, 0.5, x)` → discrete bars.

## Continuous distributions (PDF)

| Distribution | Syntax |
|---|---|
| Uniform | `Unif(a, b, x)` |
| Exponential | `Exp(λ, x)` |
| Gamma | `Gamma(α, β, x)` — shape α, rate β |
| Normal | `Norm(μ, σ, x)` |

## Input forms

| Kind | Examples |
|---|---|
| Function | `x^2` · `f(x) = sin(x)` · `y = x^2` |
| Derivative | `x^3` (plots f′ numerically) |
| Sequence | `1/n^2` · `a(n) = (-1)^n/n` |
| Series | `1/n^2` (plots partial sums Sₙ) |
| Integral | `integral(x^2, 0, 1)` via **Calculate** |
| Scalar | `sin(pi/2)` · `Bin(10, 0.5, 3)` |

## API (TypeScript)

```typescript
const {
  ready,
  computeScalar,           // number — expressions & integral(...)
  computeIntegral,         // number — ∫ₐᵇ f(x) dx
  computePoints,           // PointData[] — continuous plot
  computeDerivativePoints, // PointData[] — f′(x)
  computeSequence,         // PointData[] — (n, aₙ)
  computeSeries,           // PointData[] — (N, Sₙ)
  computeDiscretePoints,   // PointData[] — PMF bars
} = useMathEngine()
```

### Types

```typescript
interface PointData { x: number; y: number }

class MathEngineError extends Error {
  code: 'parse' | 'domain' | 'eval' | 'not_ready' | 'unknown'
}
```

## Errors

| Prefix | Code | Meaning |
|---|---|---|
| `Invalid expression:` | `parse` | Syntax error |
| `Domain error:` | `domain` | Invalid range or parameters |
| `Evaluation error:` | `eval` | Runtime evaluation failure |
