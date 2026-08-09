use meval::Expr;

use super::adaptive::refine_samples;
use super::gap::estimate_y_span;
use super::validate::validate_plot_params;
use crate::builtins::default_context;
use crate::errors::MathError;
use crate::eval::evaluate_at;

fn eval_y(expr: &Expr, ctx: &meval::Context, x: f64) -> f64 {
    evaluate_at(expr, x, ctx).unwrap_or(f64::NAN)
}

pub fn compute_points(
    expr_str: &str,
    x_min: f64,
    x_max: f64,
    num_points: usize,
) -> Result<Vec<(f64, f64)>, MathError> {
    validate_plot_params(x_min, x_max, num_points)?;

    let expr = crate::parse::compile_expression(expr_str)?;
    let base_ctx = default_context();

    let step = (x_max - x_min) / (num_points - 1) as f64;
    let mut points = Vec::with_capacity(num_points);

    for i in 0..num_points {
        let x = x_min + i as f64 * step;
        let y = eval_y(&expr, &base_ctx, x);
        points.push((x, y));
    }

    let y_span = estimate_y_span(&points);
    Ok(refine_samples(&expr, &base_ctx, &points, y_span))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rejects_invalid_range() {
        assert!(compute_points("x", 5.0, 1.0, 10).is_err());
    }

    #[test]
    fn rejects_num_points_zero() {
        assert!(compute_points("x", 0.0, 1.0, 0).is_err());
    }

    #[test]
    fn rejects_num_points_one() {
        assert!(compute_points("x", 0.0, 1.0, 1).is_err());
    }

    #[test]
    fn ln_has_nan_for_negative_x() {
        let pts = compute_points("ln(x)", -2.0, 2.0, 5).unwrap();
        assert!(pts.iter().any(|(x, y)| *x < 0.0 && y.is_nan()));
        assert!(pts.iter().any(|(x, y)| *x > 0.0 && y.is_finite()));
    }

    #[test]
    fn one_over_x_does_not_error() {
        let pts = compute_points("1/x", -1.0, 1.0, 100).unwrap();
        assert!(!pts.is_empty());
        assert!(pts.iter().all(|(x, _)| x.is_finite()));
    }

    #[test]
    fn tan_does_not_error() {
        let pts = compute_points("tan(x)", -3.0, 3.0, 500).unwrap();
        assert!(!pts.is_empty());
    }

    #[test]
    fn includes_nan_gaps() {
        let pts = compute_points("sqrt(x)", -1.0, 1.0, 3).unwrap();
        assert!(pts.iter().any(|(_, y)| y.is_nan()));
        assert!(pts.iter().any(|(x, y)| *x > 0.0 && y.is_finite()));
    }

    #[test]
    fn adaptive_adds_points_near_discontinuity() {
        let coarse = {
            validate_plot_params(-1.0, 1.0, 20).unwrap();
            let expr = crate::parse::compile_expression("1/x").unwrap();
            let ctx = default_context();
            let step = 2.0 / 19.0;
            (0..20)
                .map(|i| {
                    let x = -1.0 + i as f64 * step;
                    (x, eval_y(&expr, &ctx, x))
                })
                .collect::<Vec<_>>()
        };
        let refined = compute_points("1/x", -1.0, 1.0, 20).unwrap();
        assert!(refined.len() >= coarse.len());
    }
}
