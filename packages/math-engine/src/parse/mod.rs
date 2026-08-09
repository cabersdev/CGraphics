use meval::Expr;
use std::str::FromStr;
use crate::errors::MathError;

pub fn compile_expression(expr: &str) -> Result<Expr, MathError> {
    Expr::from_str(expr).map_err(|e| MathError::Parse(e.to_string()))
}
