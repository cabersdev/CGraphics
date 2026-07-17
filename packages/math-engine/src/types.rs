use serde::Serialize;

#[derive(Debug, Clone, Serialize)]
pub struct PointData {
    pub x: f64,
    pub y: f64,
}