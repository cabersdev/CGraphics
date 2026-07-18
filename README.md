# CGraphics - Graphing Calculator

CGraphics is an interactive graphing calculator built with a modern, high‑performance architecture. It plots mathematical functions in real time with zoom and pan, powered by a Rust engine compiled to WebAssembly for maximum speed, and a responsive React frontend with Tailwind CSS and shadcn/ui components.

## Key  Features

- Function input: type expressions in x (e.g., sin(x), x^2, e^x and see them plotted instantly;
- Dynamic list: each function gets a unique color, can be hidden/shown or deleted;
- Interactions: drag the graph to pan, use the mouse wheel to zoom;
- WASM engine: fast and accurate calculations thanks to Rust, with support for advanced math functions and probability distributions;
- Responsive: the graph automatically adapts to the container size;
- Modular architecture: monorepo managed with pnpm and Turborepo, cleanly structured code;



## Project Architecture

The project is organized as a monorepo with the following packages:
.
├── apps/
│   ├── api/               # (optional) Backend Express (not yet implemented)
│   └── web/               # React frontend (Vite + Tailwind + shadcn)
├── packages/
│   └── math-engine/       # Rust engine compiled to WASM
├── package.json           # Root dependencies and scripts
├── pnpm-workspace.yaml    # Workspace configuration
└── turbo.json             # Turborepo configuration

## Math Engine

- Written in Rust and compiled to WebAssembly using wasm-pack;
- Uses the meval crate for parsing and evaluating mathematical expressions;
- Exposes custom functions (trigonometric, hyperbolic, probability distributions, physical constants) via a custom context;
- The main exported function compute_points_wasm(expr, x_min, x_max, num_points) returns an array of {x, y} points for plotting.

