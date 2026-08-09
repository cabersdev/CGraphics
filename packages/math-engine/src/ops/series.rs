use meval::Expr;

use crate::builtins::default_context;
use crate::errors::MathError;
use crate::eval::evaluate_var;
use crate::plot::discrete_validate::validate_discrete_params;

fn eval_n(expr: &Expr, ctx: &meval::Context, n: f64) -> f64 {
    evaluate_var(expr, "n", n, ctx).unwrap_or(f64::NAN)
}

/// Partial sums S_N = Σ_{k=n_start}^{N} a_k where a_k = term_expr evaluated at n=k.
pub fn series_partial_sums(
    term_expr: &str,
    n_start: f64,
    n_end: f64,
) -> Result<Vec<(f64, f64)>, MathError> {
    validate_discrete_params(n_start, n_end)?;

    let expr = crate::parse::compile_expression(term_expr)?;
    let ctx = default_context();

    let mut points = Vec::with_capacity((n_end - n_start + 1.0) as usize);
    let mut sum = 0.0;
    let mut n = n_start;

    while n <= n_end {
        let term = eval_n(&expr, &ctx, n);
        if term.is_finite() {
            sum += term;
        }
        points.push((n, sum));
        n += 1.0;
    }

    Ok(points)
}

#[cfg(test)]
mod tests {
    use super::*;

    const EPS: f64 = 1e-9;

    #[test]
    fn partial_sum_inverse_squares() {
        let pts = series_partial_sums("1/n^2", 1.0, 4.0).unwrap();
        assert_eq!(pts.len(), 4);
        assert!((pts[0].1 - 1.0).abs() < EPS);
        assert!((pts[3].1 - (1.0 + 0.25 + 1.0 / 9.0 + 0.0625)).abs() < EPS);
    }

    #[test]
    fn partial_sum_geometric() {
        let pts = series_partial_sums("0.5^n", 0.0, 3.0).unwrap();
        let expected = 1.0 + 0.5 + 0.25 + 0.125;
        assert!((pts[3].1 - expected).abs() < EPS);
    }
}
