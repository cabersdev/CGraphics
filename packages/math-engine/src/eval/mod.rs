use meval::{Context, Expr};
use crate::builtins::default_context;
use crate::errors::MathError;

pub fn evaluate(expr: &Expr, ctx: &Context) -> Result<f64, MathError> {
    expr.eval_with_context(ctx)
        .map_err(|e| MathError::Eval(e.to_string()))
}

pub fn evaluate_at(expr: &Expr, x: f64, ctx: &Context) -> Result<f64, MathError> {
    evaluate_var(expr, "x", x, ctx)
}

pub fn evaluate_var(expr: &Expr, var: &str, value: f64, ctx: &Context) -> Result<f64, MathError> {
    let mut ctx = ctx.clone();
    ctx.var(var, value);
    evaluate(expr, &ctx)
}

pub fn evaluate_str(expr_str: &str) -> Result<f64, MathError> {
    let expr = crate::parse::compile_expression(expr_str)?;
    let ctx = default_context();
    evaluate(&expr, &ctx)
}

/// Convenience: parse + evaluate at a single x value.
#[allow(dead_code)]
pub fn evaluate_str_at(expr_str: &str, x: f64) -> Result<f64, MathError> {
    let expr = crate::parse::compile_expression(expr_str)?;
    let ctx = default_context();
    evaluate_at(&expr, x, &ctx)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parse_and_eval_scalar() {
        let v = evaluate_str("sin(pi/2)").unwrap();
        assert!((v - 1.0).abs() < 1e-10);
    }

    #[test]
    fn parse_and_eval_at_x() {
        let v = evaluate_str_at("x^2", 3.0).unwrap();
        assert!((v - 9.0).abs() < 1e-10);
    }

    #[test]
    fn evaluate_with_n() {
        let expr = crate::parse::compile_expression("1/n^2").unwrap();
        let ctx = default_context();
        let v = evaluate_var(&expr, "n", 2.0, &ctx).unwrap();
        assert!((v - 0.25).abs() < 1e-10);
    }

    #[test]
    fn domain_out_of_range_returns_nan() {
        let v = evaluate_str("ln(-1)").unwrap();
        assert!(v.is_nan());
    }

    #[test]
    fn plot_path_uses_same_kernel() {
        let expr = crate::parse::compile_expression("x^2").unwrap();
        let ctx = default_context();
        let v = evaluate_at(&expr, 4.0, &ctx).unwrap();
        assert!((v - 16.0).abs() < 1e-10);
    }

    #[test]
    fn invalid_expression_returns_parse_error() {
        let err = evaluate_str("sin(").unwrap_err();
        assert!(matches!(err, MathError::Parse(_)));
    }
}
