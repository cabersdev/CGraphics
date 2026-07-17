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