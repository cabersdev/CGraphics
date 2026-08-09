use crate::errors::MathError;

pub const MAX_DISCRETE_POINTS: usize = 10_000;

pub fn validate_discrete_params(k_min: f64, k_max: f64) -> Result<(), MathError> {
    if !k_min.is_finite() || !k_max.is_finite() {
        return Err(MathError::Domain(
            "k_min and k_max must be finite".to_string(),
        ));
    }
    if k_min.fract() != 0.0 || k_max.fract() != 0.0 {
        return Err(MathError::Domain(
            "k_min and k_max must be integers".to_string(),
        ));
    }
    if k_min > k_max {
        return Err(MathError::Domain(
            "k_min must be less than or equal to k_max".to_string(),
        ));
    }
    let count = (k_max - k_min + 1.0) as usize;
    if count > MAX_DISCRETE_POINTS {
        return Err(MathError::Domain(format!(
            "discrete range exceeds maximum of {MAX_DISCRETE_POINTS} points"
        )));
    }
    Ok(())
}
