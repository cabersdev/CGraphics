use meval::{Expr, Context};
use std::str::FromStr;

use crate::errors::MathError;

pub fn compile_expression(expr: &str) -> Result<Expr, MathError> {
    Expr::from_str(expr).map_err(|e| MathError::ParseError(e.to_string()))
}

pub fn default_context() -> Context<'static> {
    let mut ctx = Context::new();

    // Constant 
    ctx.var("pi", std::f64::consts::PI);
    ctx.var("e", std::f64::consts::E);

    // Exponential functions

    ctx.func("exp", |x: f64| -> f64 { x.exp() });

    ctx.func("ln", |x: f64| -> f64 { 
        if x <= 0.0 {
            return f64::NAN;
        }
        x.ln()
    });

    ctx.func2("log", |x: f64, base: f64| -> f64 {
        if base <= 0.0 || base == 1.0 {
            return f64::NAN;
        }
        x.log(base)
    });

    ctx.func("log2", |x: f64| -> f64 { 
        if x <= 0.0 {
            return f64::NAN;
        }
        x.log2()
    });

    ctx.func("log10", |x: f64| -> f64 { 
        if x <= 0.0 {
            return f64::NAN;
        }
        x.log10()
    });

    ctx.func("sqrt", |x: f64| -> f64 { 
        if x < 0.0 {
            return f64::NAN;
        }
        x.sqrt()
    });

    ctx.func("cbrt", |x: f64| -> f64 { 
        if x < 0.0 {
            return f64::NAN;
        }
        x.cbrt()
    });

    ctx.func2("pow", |x: f64, y: f64| -> f64 {
        if x < 0.0 {
            return f64::NAN;
        }
        x.powf(y)
    });

    // Trigonometric functions

    ctx.func("sin", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.sin()
    });
    
    ctx.func("cos", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.cos()
    });
    
    ctx.func("tan", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.tan()
    });
    
    ctx.func("cot", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.tan().recip()
    });

    ctx.func("sec", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.cos().recip()
    });
    
    ctx.func("csc", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.sin().recip()
    });

    ctx.func("arcsin", |x: f64| -> f64 { 
        if x < -1.0 || x > 1.0 {
            return f64::NAN;
        }
        x.asin()
    });
    
    ctx.func("asin", |x: f64| -> f64 { 
        if x < -1.0 || x > 1.0 {
            return f64::NAN;
        }
        x.asin()
    });
    
    ctx.func("acos", |x: f64| -> f64 { 
        if x < -1.0 || x > 1.0 {
            return f64::NAN;
        }
        x.acos()
    });

    ctx.func("arccos", |x: f64| -> f64 { 
        if x < -1.0 || x > 1.0 {
            return f64::NAN;
        }
        x.acos()
    });
    
    ctx.func("atan", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.atan()
    });

    ctx.func("arctan", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.atan()
    });
    
    ctx.func("acot", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.atan().recip()
    });

    ctx.func("arccot", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.atan().recip()
    });
    
    ctx.func("asec", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.acos().recip()
    });

    ctx.func("arcsec", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.acos().recip()
    });
    
    ctx.func("acsc", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.asin().recip()
    });

    ctx.func("arccsc", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.asin().recip()
    });
    
    // Hyperbolic functions
    
    ctx.func("sinh", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.sinh()
    });
    
    ctx.func("cosh", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.cosh()
    });

    ctx.func("tanh", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.tanh()
    });

    ctx.func("coth", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.tanh().recip()
    });

    ctx.func("csch", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.sinh().recip()
    });

    ctx.func("sech", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.cosh().recip()
    });

    ctx.func("asinh", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.asinh()
    });

    ctx.func("arcsinh", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.asinh()
    });

    ctx.func("acosh", |x: f64| -> f64 { 
        if x < 1.0 {
            return f64::NAN;
        }
        x.acosh()
    });

    ctx.func("arccosh", |x: f64| -> f64 { 
        if x < 1.0 {
            return f64::NAN;
        }
        x.acosh()
    });

    ctx.func("atanh", |x: f64| -> f64 { 
        if x < -1.0 || x > 1.0 {
            return f64::NAN;
        }
        x.atanh()
    });

    ctx.func("arctanh", |x: f64| -> f64 { 
        if x < -1.0 || x > 1.0 {
            return f64::NAN;
        }
        x.atanh()
    });

    ctx.func("acoth", |x: f64| -> f64 { 
        if x < -1.0 || x > 1.0 {
            return f64::NAN;
        }
        x.atanh().recip()
    });

    ctx.func("asech", |x: f64| -> f64 { 
        if x < 0.0 || x > 1.0 {
            return f64::NAN;
        }
        x.acosh().recip()
    });

    ctx.func("arcsech", |x: f64| -> f64 { 
        if x < 0.0 || x > 1.0 {
            return f64::NAN;
        }
        x.acosh().recip()
    });

    ctx.func("acsch", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.asinh().recip()
    });

    ctx.func("arccsch", |x: f64| -> f64 { 
        if x.is_nan() {
            return f64::NAN;
        }
        x.asinh().recip()
    });

    // Probability Discrete Distributions

    // Probability Continuous Distributions
    
    // Statistical functions

    // Physical constants

    ctx
}