use meval::Expr;

use super::discrete_validate::validate_discrete_params;
use crate::builtins::default_context;
use crate::errors::MathError;
use crate::eval::evaluate_at;

fn eval_y(expr: &Expr, ctx: &meval::Context, k: f64) -> f64 {
    evaluate_at(expr, k, ctx).unwrap_or(f64::NAN)
}

pub fn compute_discrete_points(
    expr_str: &str,
    k_min: f64,
    k_max: f64,
) -> Result<Vec<(f64, f64)>, MathError> {
    validate_discrete_params(k_min, k_max)?;

    let expr = crate::parse::compile_expression(expr_str)?;
    let ctx = default_context();

    let mut points = Vec::with_capacity((k_max - k_min + 1.0) as usize);
    let mut k = k_min;

    while k <= k_max {
        points.push((k, eval_y(&expr, &ctx, k)));
        k += 1.0;
    }

    Ok(points)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn binomial_pmf_discrete() {
        let pts = compute_discrete_points("Bin(5, 0.5, x)", 0.0, 5.0).unwrap();
        assert_eq!(pts.len(), 6);
        let sum: f64 = pts.iter().map(|(_, y)| y).sum();
        assert!((sum - 1.0).abs() < 1e-9);
    }

    #[test]
    fn poisson_pmf_discrete() {
        let pts = compute_discrete_points("Pois(2, x)", 0.0, 10.0).unwrap();
        assert_eq!(pts.len(), 11);
        assert!(pts[0].1 > 0.0);
    }

    #[test]
    fn rejects_non_integer_range() {
        assert!(compute_discrete_points("Bin(5, 0.5, x)", 0.5, 5.0).is_err());
    }
}
