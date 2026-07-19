mod errors;
mod parser;
mod evaluator;
mod points;
mod types;

use wasm_bindgen::prelude::*;
use crate::types::PointData;

#[wasm_bindgen]
pub fn compute_points_wasm(
    expr: &str,
    x_min: f64,
    x_max: f64,
    num_points: usize,
) -> Result<JsValue, JsValue> {
    let points = points::compute_points(expr, x_min, x_max, num_points)?;

    let data: Vec<PointData> = points
        .into_iter()
        .map(|(x, y)| PointData { x, y })
        .collect();

    Ok(serde_wasm_bindgen::to_value(&data)?)
}

#[wasm_bindgen]
pub fn compute_expression_wasm(
    expr: &str
) -> Result<JsValue, JsValue> {

    let expression = parser::compile_expression(expr)?;

    let ctx = parser::default_context();

    let result = expression.eval_with_context(&ctx)
        .map_err(|e| JsValue::from_str(&format!("Evaluation error: {}", e)))?;

    Ok(JsValue::from_f64(result))
}