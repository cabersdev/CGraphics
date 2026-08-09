/// Returns true when two consecutive samples should not be connected.
pub fn is_plot_gap(y0: f64, y1: f64, y_span: f64) -> bool {
    if !y0.is_finite() || !y1.is_finite() {
        return true;
    }
    let span = if y_span > 0.0 { y_span } else { 1.0 };
    (y1 - y0).abs() > span * 0.8
}

/// Estimate the y-span from a set of sampled points for gap detection.
pub fn estimate_y_span(points: &[(f64, f64)]) -> f64 {
    let mut min_y = f64::INFINITY;
    let mut max_y = f64::NEG_INFINITY;

    for (_, y) in points {
        if y.is_finite() {
            min_y = min_y.min(*y);
            max_y = max_y.max(*y);
        }
    }

    if min_y.is_finite() && max_y.is_finite() {
        (max_y - min_y).max(1.0)
    } else {
        1.0
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn detects_non_finite_gap() {
        assert!(is_plot_gap(1.0, f64::NAN, 10.0));
        assert!(is_plot_gap(f64::INFINITY, 1.0, 10.0));
    }

    #[test]
    fn detects_vertical_jump() {
        assert!(is_plot_gap(1000.0, -1000.0, 10.0));
        assert!(!is_plot_gap(1.0, 2.0, 10.0));
    }
}
