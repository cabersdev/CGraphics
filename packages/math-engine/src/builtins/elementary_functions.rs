use meval::Context;

use crate::utils::{
    acot, acoth, acsch, acsc, asec, asech, nan_if, require_in_range, require_non_negative,
    require_positive,
};

// --- Exponential & logarithmic ---

fn exp(x: f64) -> f64 {
    x.exp()
}

fn ln(x: f64) -> f64 {
    require_positive(x).ln()
}

fn log(x: f64, base: f64) -> f64 {
    if base <= 0.0 || base == 1.0 {
        return f64::NAN;
    }
    require_positive(x).log(base)
}

fn log2(x: f64) -> f64 {
    require_positive(x).log2()
}

fn log10(x: f64) -> f64 {
    require_positive(x).log10()
}

// --- Powers & roots ---

fn sqrt(x: f64) -> f64 {
    require_non_negative(x).sqrt()
}

fn cbrt(x: f64) -> f64 {
    x.cbrt()
}

fn pow(x: f64, y: f64) -> f64 {
    x.powf(y)
}

// --- Trigonometric ---

fn sin(x: f64) -> f64 {
    x.sin()
}

fn cos(x: f64) -> f64 {
    x.cos()
}

fn tan(x: f64) -> f64 {
    x.tan()
}

fn cot(x: f64) -> f64 {
    x.tan().recip()
}

fn sec(x: f64) -> f64 {
    x.cos().recip()
}

fn csc(x: f64) -> f64 {
    x.sin().recip()
}

// --- Inverse trigonometric ---

fn asin(x: f64) -> f64 {
    require_in_range(x, -1.0, 1.0).asin()
}

fn acos(x: f64) -> f64 {
    require_in_range(x, -1.0, 1.0).acos()
}

fn atan(x: f64) -> f64 {
    x.atan()
}

// --- Hyperbolic ---

fn sinh(x: f64) -> f64 {
    x.sinh()
}

fn cosh(x: f64) -> f64 {
    x.cosh()
}

fn tanh(x: f64) -> f64 {
    x.tanh()
}

fn coth(x: f64) -> f64 {
    x.tanh().recip()
}

fn csch(x: f64) -> f64 {
    x.sinh().recip()
}

fn sech(x: f64) -> f64 {
    x.cosh().recip()
}

// --- Inverse hyperbolic ---

fn asinh(x: f64) -> f64 {
    x.asinh()
}

fn acosh(x: f64) -> f64 {
    nan_if(x < 1.0, x).acosh()
}

fn atanh(x: f64) -> f64 {
    nan_if(x.abs() >= 1.0, x).atanh()
}

pub fn register(ctx: &mut Context) {
    ctx.func("exp", exp);
    ctx.func("ln", ln);
    ctx.func2("log", log);
    ctx.func("log2", log2);
    ctx.func("log10", log10);

    ctx.func("sqrt", sqrt);
    ctx.func("cbrt", cbrt);
    ctx.func2("pow", pow);

    ctx.func("sin", sin);
    ctx.func("cos", cos);
    ctx.func("tan", tan);
    ctx.func("cot", cot);
    ctx.func("sec", sec);
    ctx.func("csc", csc);

    ctx.func("asin", asin);
    ctx.func("arcsin", asin);
    ctx.func("acos", acos);
    ctx.func("arccos", acos);
    ctx.func("atan", atan);
    ctx.func("arctan", atan);
    ctx.func("acot", acot);
    ctx.func("arccot", acot);
    ctx.func("asec", asec);
    ctx.func("arcsec", asec);
    ctx.func("acsc", acsc);
    ctx.func("arccsc", acsc);

    ctx.func("sinh", sinh);
    ctx.func("cosh", cosh);
    ctx.func("tanh", tanh);
    ctx.func("coth", coth);
    ctx.func("csch", csch);
    ctx.func("sech", sech);
    ctx.func("asinh", asinh);
    ctx.func("arcsinh", asinh);
    ctx.func("acosh", acosh);
    ctx.func("arccosh", acosh);
    ctx.func("atanh", atanh);
    ctx.func("arctanh", atanh);
    ctx.func("acoth", acoth);
    ctx.func("asech", asech);
    ctx.func("arcsech", asech);
    ctx.func("acsch", acsch);
    ctx.func("arccsch", acsch);
}

#[cfg(test)]
mod tests {
    use crate::eval::evaluate_str;

    const EPS: f64 = 1e-9;

    fn approx(expr: &str, expected: f64) {
        let v = evaluate_str(expr).unwrap();
        assert!(
            (v - expected).abs() < EPS,
            "expr={expr}: got {v}, expected {expected}"
        );
    }

    fn is_nan_expr(expr: &str) {
        let v = evaluate_str(expr).unwrap();
        assert!(v.is_nan(), "expr={expr}: expected NaN, got {v}");
    }

    // --- Exponential & log ---

    #[test]
    fn exp_ln_log_values() {
        approx("exp(0)", 1.0);
        approx("ln(e)", 1.0);
        approx("log2(8)", 3.0);
        approx("log10(100)", 2.0);
        approx("log(e, e)", 1.0);
    }

    #[test]
    fn log_domain() {
        is_nan_expr("ln(0)");
        is_nan_expr("ln(-1)");
        is_nan_expr("log(-1, 10)");
        is_nan_expr("log(10, 1)");
        is_nan_expr("sqrt(-1)");
    }

    // --- Powers & roots ---

    #[test]
    fn pow_sqrt_cbrt_values() {
        approx("sqrt(9)", 3.0);
        approx("cbrt(27)", 3.0);
        approx("cbrt(-8)", -2.0);
        approx("pow(2, 3)", 8.0);
        approx("pow(-2, 2)", 4.0);
    }

    #[test]
    fn pow_non_integer_negative_base() {
        is_nan_expr("pow(-2, 0.5)");
    }

    // --- Trigonometric ---

    #[test]
    fn trig_values() {
        approx("sin(0)", 0.0);
        approx("cos(0)", 1.0);
        approx("tan(0)", 0.0);
        approx("sin(pi/2)", 1.0);
        approx("cos(pi)", -1.0);
    }

    #[test]
    fn reciprocal_trig_values() {
        approx("cot(pi/4)", 1.0);
        approx("sec(0)", 1.0);
        approx("csc(pi/2)", 1.0);
    }

    // --- Inverse trigonometric ---

    #[test]
    fn inverse_trig_values() {
        approx("asin(0.5)", std::f64::consts::FRAC_PI_6);
        approx("arcsin(0.5)", std::f64::consts::FRAC_PI_6);
        approx("acos(0.5)", std::f64::consts::FRAC_PI_3);
        approx("arccos(0.5)", std::f64::consts::FRAC_PI_3);
        approx("atan(1)", std::f64::consts::FRAC_PI_4);
        approx("arctan(1)", std::f64::consts::FRAC_PI_4);
        approx("acot(1)", std::f64::consts::FRAC_PI_4);
        approx("arccot(1)", std::f64::consts::FRAC_PI_4);
        approx("acot(-1)", 3.0 * std::f64::consts::FRAC_PI_4);
        approx("asec(2)", std::f64::consts::FRAC_PI_3);
        approx("arcsec(2)", std::f64::consts::FRAC_PI_3);
        approx("acsc(2)", std::f64::consts::FRAC_PI_6);
        approx("arccsc(2)", std::f64::consts::FRAC_PI_6);
    }

    #[test]
    fn inverse_trig_domain() {
        is_nan_expr("asin(2)");
        is_nan_expr("acos(-2)");
        is_nan_expr("asec(0.5)");
        is_nan_expr("acsc(0.5)");
    }

    // --- Hyperbolic ---

    #[test]
    fn hyperbolic_values() {
        approx("sinh(0)", 0.0);
        approx("cosh(0)", 1.0);
        approx("tanh(0)", 0.0);
        approx("sech(0)", 1.0);
    }

    // --- Inverse hyperbolic ---

    #[test]
    fn inverse_hyperbolic_values() {
        approx("asinh(0)", 0.0);
        approx("arcsinh(0)", 0.0);
        approx("acosh(1)", 0.0);
        approx("arccosh(2)", (2.0_f64).acosh());
        approx("atanh(0.5)", 0.5_f64.atanh());
        approx("arctanh(0.5)", 0.5_f64.atanh());
        approx("acoth(2)", 0.5 * (3.0_f64).ln());
        approx("asech(0.5)", (2.0_f64).acosh());
        approx("arcsech(0.5)", (2.0_f64).acosh());
        approx("acsch(1)", 1.0_f64.asinh());
        approx("arccsch(1)", 1.0_f64.asinh());
    }

    #[test]
    fn inverse_hyperbolic_domain() {
        is_nan_expr("acosh(0.5)");
        is_nan_expr("atanh(1)");
        is_nan_expr("atanh(-1)");
        is_nan_expr("acoth(0.5)");
        is_nan_expr("asech(2)");
        is_nan_expr("acsch(0)");
    }
}
