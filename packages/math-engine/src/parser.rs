use meval::{Expr, Context};
use std::str::FromStr;

use crate::errors::MathError;

pub fn compile_expression(expr: &str) -> Result<Expr, MathError> {
    Expr::from_str(expr).map_err(|e| MathError::ParseError(e.to_string()))
}

pub fn default_context() -> Context<'static> {
    let mut ctx = Context::new();

    ctx
}