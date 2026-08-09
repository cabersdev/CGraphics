/// arccot(x) = π/2 − atan(x)
pub fn acot(x: f64) -> f64 {
    std::f64::consts::FRAC_PI_2 - x.atan()
}

/// arcsec(x) = acos(1/x), domain |x| ≥ 1
pub fn asec(x: f64) -> f64 {
    if x.abs() < 1.0 {
        return f64::NAN;
    }
    (1.0 / x).acos()
}

/// arccsc(x) = asin(1/x), domain |x| ≥ 1
pub fn acsc(x: f64) -> f64 {
    if x.abs() < 1.0 {
        return f64::NAN;
    }
    (1.0 / x).asin()
}

/// arccoth(x) = atanh(1/x), domain |x| > 1
pub fn acoth(x: f64) -> f64 {
    if x.abs() <= 1.0 {
        return f64::NAN;
    }
    (1.0 / x).atanh()
}

/// arcsech(x) = acosh(1/x), domain 0 < x ≤ 1
pub fn asech(x: f64) -> f64 {
    if x <= 0.0 || x > 1.0 {
        return f64::NAN;
    }
    (1.0 / x).acosh()
}

/// arccsch(x) = asinh(1/x), domain x ≠ 0
pub fn acsch(x: f64) -> f64 {
    if x == 0.0 {
        return f64::NAN;
    }
    (1.0 / x).asinh()
}

#[cfg(test)]
mod tests {
    use super::*;

    const EPS: f64 = 1e-10;

    fn approx(a: f64, b: f64) {
        assert!((a - b).abs() < EPS, "got {a}, expected {b}");
    }

    #[test]
    fn acot_values() {
        approx(acot(1.0), std::f64::consts::FRAC_PI_4);
        approx(acot(-1.0), 3.0 * std::f64::consts::FRAC_PI_4);
        approx(acot(0.0), std::f64::consts::FRAC_PI_2);
    }

    #[test]
    fn asec_acsc_values() {
        approx(asec(2.0), std::f64::consts::FRAC_PI_3);
        approx(acsc(2.0), std::f64::consts::FRAC_PI_6);
        assert!(asec(0.5).is_nan());
        assert!(acsc(0.5).is_nan());
    }

    #[test]
    fn acoth_domain() {
        approx(acoth(2.0), 0.5 * (3.0_f64).ln());
        assert!(acoth(1.0).is_nan());
        assert!(acoth(0.5).is_nan());
    }

    #[test]
    fn asech_acsch_values() {
        approx(asech(0.5), (2.0_f64).acosh());
        approx(acsch(1.0), 1.0_f64.asinh());
        assert!(asech(2.0).is_nan());
        assert!(acsch(0.0).is_nan());
    }
}
