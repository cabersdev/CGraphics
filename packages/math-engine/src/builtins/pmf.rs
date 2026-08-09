// Probability Mass Functions

use meval::Context;

use crate::utils::{binomial_coefficient, factorial};

fn is_non_negative_integer(v: f64) -> bool {
    v >= 0.0 && v.fract() == 0.0
}

/// Bernoulli(p, k): k ∈ {0, 1}
fn bernoulli(p: f64, k: f64) -> f64 {
    if p < 0.0 || p > 1.0 {
        return f64::NAN;
    }
    if k == 0.0 {
        1.0 - p
    } else if k == 1.0 {
        p
    } else {
        0.0
    }
}

/// Binomial(n, p, k)
fn binomial(n: f64, p: f64, k: f64) -> f64 {
    if n < 0.0 || p < 0.0 || p > 1.0 || !is_non_negative_integer(n) || !is_non_negative_integer(k) {
        if n < 0.0 || p < 0.0 || p > 1.0 {
            return f64::NAN;
        }
        return 0.0;
    }
    if k < 0.0 || k > n {
        0.0
    } else {
        binomial_coefficient(n, k) * p.powf(k) * (1.0 - p).powf(n - k)
    }
}

/// Poisson(λ, k)
fn poisson(lambda: f64, k: f64) -> f64 {
    if lambda < 0.0 {
        return f64::NAN;
    }
    if k < 0.0 || !is_non_negative_integer(k) {
        return 0.0;
    }
    lambda.powf(k) * (-lambda).exp() / factorial(k)
}

/// Geometric(p, k): number of trials until first success, k ≥ 1
fn geometric(p: f64, k: f64) -> f64 {
    if p <= 0.0 || p > 1.0 {
        return f64::NAN;
    }
    if k < 1.0 || !is_non_negative_integer(k) {
        return 0.0;
    }
    (1.0 - p).powf(k - 1.0) * p
}

/// Hypergeometric(N, K, n, k)
/// N = population size, K = successes in population, n = sample size, k = successes in sample
fn hypergeometric(n_pop: f64, k_pop: f64, n_sample: f64, k: f64) -> f64 {
    if !is_non_negative_integer(n_pop)
        || !is_non_negative_integer(k_pop)
        || !is_non_negative_integer(n_sample)
        || !is_non_negative_integer(k)
    {
        if n_pop < 0.0 || k_pop < 0.0 || n_sample < 0.0 {
            return f64::NAN;
        }
        return 0.0;
    }

    if k_pop > n_pop || n_sample > n_pop {
        return f64::NAN;
    }

    let k_min = (n_sample + k_pop - n_pop).max(0.0);
    let k_max = k_pop.min(n_sample);

    if k < k_min || k > k_max {
        return 0.0;
    }

    let denom = binomial_coefficient(n_pop, n_sample);
    if denom == 0.0 {
        return 0.0;
    }

    binomial_coefficient(k_pop, k) * binomial_coefficient(n_pop - k_pop, n_sample - k)
        / denom
}

pub fn register(ctx: &mut Context) {
    ctx.func2("Ber", bernoulli);
    ctx.func2("Bernoulli", bernoulli);

    ctx.func3("Bin", binomial);
    ctx.func3("Binomial", binomial);

    ctx.func2("Pois", poisson);
    ctx.func2("Poisson", poisson);

    ctx.func2("Geom", geometric);
    ctx.func2("Geometric", geometric);

    ctx.funcn("Hyper", |xs: &[f64]| hypergeometric(xs[0], xs[1], xs[2], xs[3]), 4);
    ctx.funcn("Hypergeometric", |xs: &[f64]| hypergeometric(xs[0], xs[1], xs[2], xs[3]), 4);
}

#[cfg(test)]
mod tests {
    use crate::eval::evaluate_str;

    const EPS: f64 = 1e-9;

    fn approx(expr: &str, expected: f64) {
        let v = evaluate_str(expr).unwrap();
        assert!(
            (v - expected).abs() < EPS,
            "expr={expr}: got {v}, expected {expected}"
        );
    }

    #[test]
    fn bernoulli_values() {
        approx("Ber(0.3, 0)", 0.7);
        approx("Ber(0.3, 1)", 0.3);
        approx("Bernoulli(0.3, 2)", 0.0);
    }

    #[test]
    fn binomial_values() {
        approx("Bin(5, 0.5, 2)", 10.0 / 32.0);
        approx("Binomial(5, 0.5, 6)", 0.0);
    }

    #[test]
    fn poisson_values() {
        approx("Pois(1, 0)", (-1.0_f64).exp());
        approx("Poisson(2, 1)", 2.0 * (-2.0_f64).exp());
    }

    #[test]
    fn geometric_values() {
        approx("Geom(0.5, 1)", 0.5);
        approx("Geom(0.5, 2)", 0.25);
        approx("Geometric(0.5, 0)", 0.0);
    }

    #[test]
    fn hypergeometric_values() {
        // N=10, K=5, n=3, k=2 → C(5,2)*C(5,1)/C(10,3) = 5/12
        approx("Hyper(10, 5, 3, 2)", 5.0 / 12.0);
        approx("Hypergeometric(10, 5, 3, 4)", 0.0);
    }
}
