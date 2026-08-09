pub fn factorial(n: f64) -> f64 {
    if n < 0.0 || n.fract() != 0.0 {
        return 0.0;
    }
    let n = n as u64;
    (1..=n).fold(1.0, |acc, i| acc * i as f64)
}

pub fn binomial_coefficient(n: f64, k: f64) -> f64 {
    if n < 0.0 || k < 0.0 || k > n || n.fract() != 0.0 || k.fract() != 0.0 {
        return 0.0;
    }
    factorial(n) / (factorial(k) * factorial(n - k))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn factorial_values() {
        assert_eq!(factorial(0.0), 1.0);
        assert_eq!(factorial(5.0), 120.0);
        assert_eq!(factorial(-1.0), 0.0);
        assert_eq!(factorial(2.5), 0.0);
    }

    #[test]
    fn binomial_values() {
        assert_eq!(binomial_coefficient(5.0, 2.0), 10.0);
        assert_eq!(binomial_coefficient(5.0, 6.0), 0.0);
    }
}
