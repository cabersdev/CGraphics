use meval::Expr;

use crate::builtins::default_context;
use crate::errors::MathError;
use crate::eval::evaluate_var;
use crate::plot::discrete_validate::validate_discrete_params;

fn eval_n(expr: &Expr, ctx: &meval::Context, n: f64) -> f64 {
    evaluate_var(expr, "n", n, ctx).unwrap_or(f64::NAN)
}

pub fn sequence_points(
    expr_str: &str,
    n_min: f64,
    n_max: f64,
) -> Result<Vec<(f64, f64)>, MathError> {
    validate_discrete_params(n_min, n_max)?;

    let expr = crate::parse::compile_expression(expr_str)?;
    let ctx = default_context();

    let mut points = Vec::with_capacity((n_max - n_min + 1.0) as usize);
    let mut n = n_min;

    while n <= n_max {
        points.push((n, eval_n(&expr, &ctx, n)));
        n += 1.0;
    }

    Ok(points)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn harmonic_sequence() {
        let pts = sequence_points("1/n", 1.0, 5.0).unwrap();
        assert_eq!(pts.len(), 5);
        assert!((pts[0].1 - 1.0).abs() < 1e-10);
        assert!((pts[1].1 - 0.5).abs() < 1e-10);
    }

    #[test]
    fn arithmetic_sequence() {
        let pts = sequence_points("2*n - 1", 0.0, 4.0).unwrap();
        assert!((pts[2].1 - 3.0).abs() < 1e-10); // n=2 → 3
        assert!((pts[4].1 - 7.0).abs() < 1e-10); // n=4 → 7
    }
}
