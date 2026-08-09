use meval::Expr;

use crate::builtins::default_context;
use crate::errors::MathError;
use crate::eval::evaluate_at;

const DEFAULT_INTERVALS: usize = 1000;

fn eval_y(expr: &Expr, ctx: &meval::Context, x: f64) -> f64 {
    evaluate_at(expr, x, ctx).unwrap_or(f64::NAN)
}

/// Composite Simpson's rule with an even number of subintervals.
fn simpson(f: impl Fn(f64) -> f64, a: f64, b: f64, n: usize) -> f64 {
    let n = if n % 2 == 0 { n } else { n + 1 };
    let h = (b - a) / n as f64;
    let mut sum = f(a) + f(b);

    for i in 1..n {
        let x = a + i as f64 * h;
        let coeff = if i % 2 == 0 { 2.0 } else { 4.0 };
        sum += coeff * f(x);
    }

    sum * h / 3.0
}

pub fn definite_integral(expr_str: &str, a: f64, b: f64) -> Result<f64, MathError> {
    if !a.is_finite() || !b.is_finite() {
        return Err(MathError::Domain(
            "integration bounds must be finite".to_string(),
        ));
    }
    if a >= b {
        return Err(MathError::Domain(
            "lower bound must be less than upper bound".to_string(),
        ));
    }

    let expr = crate::parse::compile_expression(expr_str)?;
    let ctx = default_context();

    Ok(simpson(|x| eval_y(&expr, &ctx, x), a, b, DEFAULT_INTERVALS))
}

#[cfg(test)]
mod tests {
    use super::*;

    const EPS: f64 = 1e-4;

    #[test]
    fn integral_x_squared() {
        let v = definite_integral("x^2", 0.0, 1.0).unwrap();
        assert!((v - 1.0 / 3.0).abs() < EPS);
    }

    #[test]
    fn integral_sin() {
        let v = definite_integral("sin(x)", 0.0, std::f64::consts::PI).unwrap();
        assert!((v - 2.0).abs() < EPS);
    }

    #[test]
    fn rejects_invalid_bounds() {
        assert!(definite_integral("x", 1.0, 0.0).is_err());
    }
}
