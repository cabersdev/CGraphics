/// Natural log of the Gamma function, for x > 0.
pub fn ln_gamma(x: f64) -> f64 {
    if x <= 0.0 {
        return f64::NAN;
    }

    // Lanczos approximation (g = 7)
    const G: f64 = 7.0;
    const COEFFS: [f64; 9] = [
        0.99999999999980993,
        676.5203681218851,
        -1259.1392167224028,
        771.32342877765313,
        -176.61502916214059,
        12.507343278686905,
        -0.13857109526572012,
        9.9843695780195716e-6,
        1.5056327351493116e-7,
    ];

    if x < 0.5 {
        return (std::f64::consts::PI / ((std::f64::consts::PI * x).sin())).ln() - ln_gamma(1.0 - x);
    }

    let mut sum = COEFFS[0];
    for (i, &c) in COEFFS.iter().enumerate().skip(1) {
        sum += c / (x + i as f64 - 1.0);
    }

    let t = x + G - 0.5;
    (2.0 * std::f64::consts::PI).sqrt().ln() + (t.ln() * (x - 0.5)) - t + sum.ln()
}

#[allow(dead_code)]
pub fn gamma(x: f64) -> f64 {
    ln_gamma(x).exp()
}

#[cfg(test)]
mod tests {
    use super::*;

    const EPS: f64 = 1e-6;

    #[test]
    fn ln_gamma_known_values() {
        assert!((ln_gamma(1.0) - 0.0).abs() < EPS);
        assert!((ln_gamma(2.0) - 0.0).abs() < EPS); // Γ(2) = 1!
        assert!((ln_gamma(3.0) - 2.0_f64.ln()).abs() < EPS); // Γ(3) = 2!
    }
}
