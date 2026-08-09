use crate::errors::MathError;

pub const MAX_POINTS: usize = 50_000;

pub fn validate_plot_params(
    x_min: f64,
    x_max: f64,
    num_points: usize,
) -> Result<(), MathError> {
    if !x_min.is_finite() || !x_max.is_finite() {
        return Err(MathError::Domain(
            "x_min and x_max must be finite".to_string(),
        ));
    }
    if x_min >= x_max {
        return Err(MathError::Domain(
            "x_min must be less than x_max".to_string(),
        ));
    }
    if num_points < 2 {
        return Err(MathError::Domain(
            "At least 2 points needed".to_string(),
        ));
    }
    if num_points > MAX_POINTS {
        return Err(MathError::Domain(format!(
            "num_points exceeds maximum of {MAX_POINTS}"
        )));
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rejects_inverted_range() {
        assert!(validate_plot_params(5.0, 1.0, 10).is_err());
    }

    #[test]
    fn rejects_equal_bounds() {
        assert!(validate_plot_params(1.0, 1.0, 10).is_err());
    }

    #[test]
    fn rejects_zero_points() {
        assert!(validate_plot_params(0.0, 1.0, 0).is_err());
    }

    #[test]
    fn rejects_non_finite_bounds() {
        assert!(validate_plot_params(f64::NAN, 1.0, 10).is_err());
        assert!(validate_plot_params(0.0, f64::INFINITY, 10).is_err());
    }

    #[test]
    fn accepts_valid_params() {
        assert!(validate_plot_params(0.0, 1.0, 100).is_ok());
    }
}
