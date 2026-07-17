use meval::{Context, Expr};
use crate::errors::MathError;

pub fn evaluate_expression(expr: &Expr, x: f64, base_ctx: &Context) -> Result<f64, MathError> {
    let mut ctx = base_ctx.clone();
    ctx.var("x", x);

    expr.eval_with_context(&ctx).map_err(|e| MathError::EvaluationError(e.to_string()))
}