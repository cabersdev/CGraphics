use wasm_bindgen::JsValue;

#[derive(Debug, thiserror::Error)]
pub enum MathError {
    #[error("Invalid expression: {0}")]
    ParseError(String),

    #[error("Evaluation error: {0}")]
    EvaluationError(String),
}

impl From<MathError> for JsValue {
    fn from(error: MathError) -> Self {
        JsValue::from(error.to_string())
    }
}