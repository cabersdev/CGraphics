use meval::{Context, Expr};

use super::gap::is_plot_gap;
use super::validate::MAX_POINTS;
use crate::eval::evaluate_at;

const MAX_REFINE_DEPTH: u32 = 12;

fn eval_y(expr: &Expr, ctx: &Context, x: f64) -> f64 {
    evaluate_at(expr, x, ctx).unwrap_or(f64::NAN)
}

/// Subdivide intervals with large jumps or non-finite values.
pub fn refine_samples(
    expr: &Expr,
    ctx: &Context,
    base: &[(f64, f64)],
    y_span: f64,
) -> Vec<(f64, f64)> {
    let mut extra: Vec<(f64, f64)> = Vec::new();
    let mut budget = base.len().saturating_mul(2);

    for window in base.windows(2) {
        let (x0, y0) = window[0];
        let (x1, y1) = window[1];
        refine_segment(
            expr,
            ctx,
            x0,
            y0,
            x1,
            y1,
            0,
            y_span,
            &mut extra,
            &mut budget,
        );
    }

    if extra.is_empty() {
        return base.to_vec();
    }

    let mut all: Vec<(f64, f64)> = base.iter().chain(extra.iter()).copied().collect();
    all.sort_by(|a, b| a.0.partial_cmp(&b.0).unwrap_or(std::cmp::Ordering::Equal));
    all.dedup_by(|a, b| (a.0 - b.0).abs() < 1e-15);

    if all.len() > MAX_POINTS {
        all.truncate(MAX_POINTS);
    }

    all
}

fn refine_segment(
    expr: &Expr,
    ctx: &Context,
    x0: f64,
    y0: f64,
    x1: f64,
    y1: f64,
    depth: u32,
    y_span: f64,
    extra: &mut Vec<(f64, f64)>,
    budget: &mut usize,
) {
    if depth >= MAX_REFINE_DEPTH || *budget == 0 {
        return;
    }
    if !is_plot_gap(y0, y1, y_span) {
        return;
    }

    let xm = (x0 + x1) / 2.0;
    let ym = eval_y(expr, ctx, xm);

    refine_segment(expr, ctx, x0, y0, xm, ym, depth + 1, y_span, extra, budget);
    extra.push((xm, ym));
    *budget = budget.saturating_sub(1);
    refine_segment(expr, ctx, xm, ym, x1, y1, depth + 1, y_span, extra, budget);
}
