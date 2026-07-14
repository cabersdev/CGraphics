use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn add(left: f64, right: f64) -> f64 {
    left + right
}

#[wasm_bindgen]
pub fn evaluate_sin(x: f64) -> f64 {
    x.sin()
}