use meval::Context;

mod constants;
mod elementary_functions;
mod pdf;
mod pmf;

pub fn default_context() -> Context<'static> {
    let mut ctx = Context::new();

    constants::register(&mut ctx);
    elementary_functions::register(&mut ctx);
    pmf::register(&mut ctx);
    pdf::register(&mut ctx);
    ctx
}