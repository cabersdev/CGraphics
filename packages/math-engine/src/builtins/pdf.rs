// Probability Density Functions

use meval::Context;

use crate::utils::ln_gamma;

const INV_SQRT_2PI: f64 = 0.3989422804014327; // 1 / sqrt(2π)

/// Uniform(a, b, x): support [a, b]
fn uniform(a: f64, b: f64, x: f64) -> f64 {
    if a >= b {
        return f64::NAN;
    }
    if x >= a && x <= b {
        1.0 / (b - a)
    } else {
        0.0
    }
}

/// Exponential(λ, x): rate λ > 0, support x ≥ 0
fn exponential(lambda: f64, x: f64) -> f64 {
    if lambda <= 0.0 {
        return f64::NAN;
    }
    if x < 0.0 {
        0.0
    } else {
        lambda * (-lambda * x).exp()
    }
}

/// Gamma(α, β, x): shape α > 0, rate β > 0, support x > 0
fn gamma_pdf(alpha: f64, beta: f64, x: f64) -> f64 {
    if alpha <= 0.0 || beta <= 0.0 {
        return f64::NAN;
    }
    if x <= 0.0 {
        return 0.0;
    }
    let log_pdf = alpha * beta.ln() + (alpha - 1.0) * x.ln() - beta * x - ln_gamma(alpha);
    log_pdf.exp()
}

/// Normal(μ, σ, x): σ > 0
fn normal(mu: f64, sigma: f64, x: f64) -> f64 {
    if sigma <= 0.0 {
        return f64::NAN;
    }
    let z = (x - mu) / sigma;
    INV_SQRT_2PI / sigma * (-0.5 * z * z).exp()
}

pub fn register(ctx: &mut Context) {
    ctx.func3("Unif", uniform);
    ctx.func3("Uniform", uniform);

    ctx.func2("Exp", exponential);
    ctx.func2("Exponential", exponential);

    ctx.func3("Gamma", gamma_pdf);

    ctx.func3("Norm", normal);
    ctx.func3("Normal", normal);
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::eval::evaluate_str;

    const EPS: f64 = 1e-6;

    fn approx(expr: &str, expected: f64) {
        let v = evaluate_str(expr).unwrap();
        assert!(
            (v - expected).abs() < EPS,
            "expr={expr}: got {v}, expected {expected}"
        );
    }

    #[test]
    fn uniform_pdf() {
        approx("Unif(0, 4, 2)", 0.25);
        approx("Uniform(0, 4, 5)", 0.0);
    }

    #[test]
    fn exponential_pdf() {
        approx("Exp(1, 0)", 1.0);
        approx("Exponential(2, 1)", 2.0 * (-2.0_f64).exp());
        approx("Exp(1, -1)", 0.0);
    }

    #[test]
    fn gamma_pdf_value() {
        // Exp(1,x) = Gamma(1,1,x)
        let v = evaluate_str("Gamma(1, 1, 1)").unwrap();
        let e = (-1.0_f64).exp();
        assert!((v - e).abs() < EPS);
    }

    #[test]
    fn normal_pdf() {
        approx("Norm(0, 1, 0)", INV_SQRT_2PI);
        approx("Normal(0, 1, 100)", 0.0);
    }
}
