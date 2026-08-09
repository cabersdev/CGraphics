use meval::Context;

pub fn register(ctx: &mut Context) {
    ctx.var("pi", std::f64::consts::PI);
    ctx.var("e", std::f64::consts::E);
    ctx.var("phi", (1.0 + f64::sqrt(5.0)) / 2.0);
    ctx.var("tau", std::f64::consts::TAU);
}

#[cfg(test)]
mod tests {
    use crate::eval::evaluate_str;

    const EPS: f64 = 1e-10;

    fn approx(expr: &str, expected: f64) {
        let v = evaluate_str(expr).unwrap();
        assert!(
            (v - expected).abs() < EPS,
            "expr={expr}: got {v}, expected {expected}"
        );
    }

    #[test]
    fn constants_values() {
        approx("pi", std::f64::consts::PI);
        approx("e", std::f64::consts::E);
        approx("phi", (1.0 + 5.0_f64.sqrt()) / 2.0);
        approx("tau", std::f64::consts::TAU);
        approx("tau / 2", std::f64::consts::PI);
    }
}
