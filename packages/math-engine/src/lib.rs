mod errors;
mod types;
mod parse;
mod builtins;
mod eval;
mod plot;
mod utils;

use wasm_bindgen::prelude::*;
use crate::types::PointData;

#[wasm_bindgen]
pub fn compute_points_wasm(
    expr: &str,
    x_min: f64,
    x_max: f64,
    num_points: usize,
) -> Result<JsValue, JsValue> {
    let points = plot::compute_points(expr, x_min, x_max, num_points)?;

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

    let result = eval::evaluate_str(expr)?;

    Ok(JsValue::from_f64(result))
}