/**
 * Accepted expression syntax for the CGraphics math engine.
 * The web app uses this contract; the underlying parser is an implementation detail.
 */
export const MATH_SYNTAX = {
  variables: {
    x: 'independent variable for functions f(x), derivatives, PDFs, and integrals',
    n: 'index for sequences a(n) and series terms',
  },

  operators: ['+', '-', '*', '/', '^', '(', ')'],

  constants: ['pi', 'e', 'phi', 'tau'],

  elementary: [
    'exp', 'ln', 'log', 'log2', 'log10', 'sqrt', 'cbrt', 'pow',
    'sin', 'cos', 'tan', 'cot', 'sec', 'csc',
    'asin', 'arcsin', 'acos', 'arccos', 'atan', 'arctan',
    'sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh',
  ],

  discreteDistributions: {
    Bernoulli: 'Ber(p, k) or Bernoulli(p, k)',
    Binomial: 'Bin(n, p, k) or Binomial(n, p, k)',
    Poisson: 'Pois(λ, k) or Poisson(λ, k)',
    Geometric: 'Geom(p, k) or Geometric(p, k)  — k ≥ 1',
    Hypergeometric: 'Hyper(N, K, n, k) or Hypergeometric(N, K, n, k)',
  },

  continuousDistributions: {
    Uniform: 'Unif(a, b, x) or Uniform(a, b, x)',
    Exponential: 'Exp(λ, x) or Exponential(λ, x)',
    Gamma: 'Gamma(α, β, x)  — shape α, rate β',
    Normal: 'Norm(μ, σ, x) or Normal(μ, σ, x)',
  },

  inputForms: {
    function: 'x^2  |  f(x) = sin(x)  |  y = x^2',
    derivative: 'x^3  — plots f\'(x) numerically',
    sequence: '1/n^2  |  a(n) = (-1)^n / n',
    series: '1/n^2  — plots partial sums S_N',
    integral: 'integral(x^2, 0, 1)  — definite integral via Calculate',
    scalar: 'sin(pi/2)  |  Bin(10, 0.5, 3)',
  },

  examples: [
    { label: 'Function', expr: 'x^2' },
    { label: 'Derivative', expr: 'sin(x)', kind: 'derivative' },
    { label: 'Sequence', expr: '1/n^2', kind: 'sequence' },
    { label: 'Series', expr: '1/n^2', kind: 'series' },
    { label: 'Integral', expr: 'integral(x^2, 0, 1)', kind: 'scalar' },
    { label: 'Normal PDF', expr: 'Norm(0, 1, x)' },
    { label: 'Binomial PMF', expr: 'Bin(10, 0.5, x)' },
  ],
} as const

export type SyntaxSection = keyof typeof MATH_SYNTAX
