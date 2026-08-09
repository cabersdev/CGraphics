pub fn nan_if(cond: bool, value: f64) -> f64 {
    if cond { f64::NAN } else { value }
}

pub fn require_positive(x: f64) -> f64 {
    nan_if(x <= 0.0, x)
}

pub fn require_non_negative(x: f64) -> f64 {
    nan_if(x < 0.0, x)
}

pub fn require_in_range(x: f64, min: f64, max: f64) -> f64 {
    nan_if(x < min || x > max, x)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn require_positive_rejects_zero() {
        assert!(require_positive(0.0).is_nan());
        assert_eq!(require_positive(1.0), 1.0);
    }

    #[test]
    fn require_in_range_bounds() {
        assert!(require_in_range(2.0, -1.0, 1.0).is_nan());
        assert_eq!(require_in_range(0.5, -1.0, 1.0), 0.5);
    }
}
