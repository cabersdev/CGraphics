mod errors;
mod types;
mod parse;
mod builtins;
mod eval;
mod plot;
mod ops;
mod utils;

use wasm_bindgen::prelude::*;
use crate::types::PointData;

fn points_to_js(points: Vec<(f64, f64)>) -> Result<JsValue, JsValue> {
    let data: Vec<PointData> = points
        .into_iter()
        .map(|(x, y)| PointData { x, y })
        .collect();
    Ok(serde_wasm_bindgen::to_value(&data)?)
}

#[wasm_bindgen]
pub fn compute_discrete_points_wasm(
    expr: &str,
    k_min: f64,
    k_max: f64,
) -> Result<JsValue, JsValue> {
    let points = plot::compute_discrete_points(expr, k_min, k_max)?;
    points_to_js(points)
}

#[wasm_bindgen]
pub fn compute_points_wasm(
    expr: &str,
    x_min: f64,
    x_max: f64,
    num_points: usize,
) -> Result<JsValue, JsValue> {
    let points = plot::compute_points(expr, x_min, x_max, num_points)?;
    points_to_js(points)
}

#[wasm_bindgen]
pub fn compute_derivative_points_wasm(
    expr: &str,
    x_min: f64,
    x_max: f64,
    num_points: usize,
) -> Result<JsValue, JsValue> {
    let points = ops::derivative_points(expr, x_min, x_max, num_points)?;
    points_to_js(points)
}

#[wasm_bindgen]
pub fn compute_integral_wasm(expr: &str, a: f64, b: f64) -> Result<f64, JsValue> {
    let result = ops::definite_integral(expr, a, b)?;
    Ok(result)
}

#[wasm_bindgen]
pub fn compute_sequence_points_wasm(
    expr: &str,
    n_min: f64,
    n_max: f64,
) -> Result<JsValue, JsValue> {
    let points = ops::sequence_points(expr, n_min, n_max)?;
    points_to_js(points)
}

#[wasm_bindgen]
pub fn compute_series_points_wasm(
    term_expr: &str,
    n_start: f64,
    n_end: f64,
) -> Result<JsValue, JsValue> {
    let points = ops::series_partial_sums(term_expr, n_start, n_end)?;
    points_to_js(points)
}

#[wasm_bindgen]
pub fn compute_expression_wasm(expr: &str) -> Result<JsValue, JsValue> {
    let result = eval::evaluate_str(expr)?;
    Ok(JsValue::from_f64(result))
}
