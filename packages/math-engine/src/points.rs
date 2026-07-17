use crate::evaluator::evaluate_expression;
use crate::errors::MathError;
use crate::parser::default_context;

pub fn compute_points(
    expr_str: & str,
    x_min: f64,
    x_max: f64,
    num_points: usize,
) -> Result<Vec<(f64, f64)>, MathError> {
    let expr = crate::parser::compile_expression(expr_str)?;
    let base_ctx = default_context();

    let step = (x_max - x_min) / (num_points - 1) as f64;

    if num_points < 2 {
        return Err(MathError::EvaluationError("At least 2 points needed".to_string()))
    }

    let mut points = Vec::with_capacity(num_points);

    for i in 0..num_points {
        let x = x_min + i as f64 * step;
        let y = evaluate_expression(&expr, x, &base_ctx)?;

        points.push((x, y));
    }
    Ok(points)
}
