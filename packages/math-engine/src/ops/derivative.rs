use meval::Expr;

use crate::builtins::default_context;
use crate::errors::MathError;
use crate::eval::evaluate_at;
use crate::plot::validate::validate_plot_params;

fn eval_y(expr: &Expr, ctx: &meval::Context, x: f64) -> f64 {
    evaluate_at(expr, x, ctx).unwrap_or(f64::NAN)
}

fn numerical_derivative(f: impl Fn(f64) -> f64, x: f64) -> f64 {
    let h = (x.abs() * 1e-8).max(1e-6);
    let y_plus = f(x + h);
    let y_minus = f(x - h);

    if !y_plus.is_finite() || !y_minus.is_finite() {
        return f64::NAN;
    }

    (y_plus - y_minus) / (2.0 * h)
}

pub fn derivative_points(
    expr_str: &str,
    x_min: f64,
    x_max: f64,
    num_points: usize,
) -> Result<Vec<(f64, f64)>, MathError> {
    validate_plot_params(x_min, x_max, num_points)?;

    let expr = crate::parse::compile_expression(expr_str)?;
    let ctx = default_context();

    let step = (x_max - x_min) / (num_points - 1) as f64;
    let mut points = Vec::with_capacity(num_points);

    for i in 0..num_points {
        let x = x_min + i as f64 * step;
        let y = numerical_derivative(|xv| eval_y(&expr, &ctx, xv), x);
        points.push((x, y));
    }

    Ok(points)
}

#[cfg(test)]
mod tests {
    use super::*;

    const EPS: f64 = 1e-4;

    #[test]
    fn derivative_of_x_squared() {
        let pts = derivative_points("x^2", -2.0, 2.0, 5).unwrap();
        let at_zero = pts.iter().find(|(x, _)| (*x - 0.0).abs() < 0.01).unwrap().1;
        assert!((at_zero - 0.0).abs() < EPS);

        let at_two = pts.iter().find(|(x, _)| (*x - 2.0).abs() < 0.01).unwrap().1;
        assert!((at_two - 4.0).abs() < EPS);
    }

    #[test]
    fn derivative_of_sin() {
        let pts = derivative_points("sin(x)", 0.0, std::f64::consts::PI, 50).unwrap();
        let at_zero = pts[0].1;
        assert!((at_zero - 1.0).abs() < 0.01);
    }
}
