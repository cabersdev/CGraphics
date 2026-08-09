// Probability Mass Functions

use meval::Context;

use crate::utils::{binomial_coefficient, factorial};

pub fn register(ctx: &mut Context) {
    ctx.func2("Ber", |p: f64, k: f64| -> f64 {
        if k != 0.0 && k != 1.0 {
            0.0
        } else if k == 0.0 {
            1.0 - p
        } else {
            p
        }
    });

    ctx.func3("Bin", |n: f64, p: f64, k: f64| -> f64 {
        if n < 0.0 || p < 0.0 || p > 1.0 {
            return f64::NAN;
        }

        if k < 0.0 || k > n {
            0.0
        } else {
            binomial_coefficient(n, k) * p.powf(k) * (1.0 - p).powf(n - k)
        }
    });

    ctx.func2("Pois", |lambda: f64, k: f64| -> f64 {
        if lambda < 0.0 {
            return f64::NAN;
        }
        if k < 0.0 {
            return 0.0;
        }
        lambda.powf(k) * (-lambda).exp() / factorial(k)
    });
}
