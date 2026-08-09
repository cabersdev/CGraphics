import { create } from 'zustand';

// Mathematical function definition
interface FunctionDef {
    id: string
    expression: string
    color: string
    isVisible: boolean
    plotMode: 'continuous' | 'discrete'
    kind: 'function' | 'derivative' | 'sequence' | 'series'
}

interface ExpressionDef {
    id: string // unique identifier for the expression
    expression: string // mathematical expression of the expression
    result: number // result of the expression
}

// Describes the state of the app
interface AppState {
    functions: FunctionDef[]
    expressions: ExpressionDef[]

    // The viewport is the visible area of the graph
    viewport: {
        xMin: number
        xMax: number
        yMin: number
        yMax: number
    }

    activeList: 'functions' | 'expressions' // the list that is currently active

    // Actions
    addFunction: (functionDef: Omit<FunctionDef, 'id'> & { id?: string }) => void
    addExpression: (expressionDef: ExpressionDef) => void
    removeFunction: (id: string) => void
    removeExpression: (id: string) => void
    toggleVisibility: (id: string) => void
    setViewport: (newViewport: Partial<AppState['viewport']>) => void
    setActiveList: (list: 'functions' | 'expressions') => void
}

export const useAppStore = create<AppState>((set) => ({
    functions: [],
    expressions: [],

    activeList: 'functions',

    viewport: { xMin: -10, xMax: 10, yMin: -10, yMax: 10 },
  
    addFunction: (expr) =>
      set((state) => ({
        functions: [
          ...state.functions,
          {
            id: expr.id ?? crypto.randomUUID(),
            expression: expr.expression,
            color: expr.color,
            isVisible: expr.isVisible ?? true,
            plotMode: expr.plotMode ?? 'continuous',
            kind: expr.kind ?? 'function',
          },
        ],
      })),

    addExpression: (expr: ExpressionDef) =>
      set((state) => ({
        expressions: [
          ...state.expressions,
          expr,
        ],
      })),

    removeFunction: (id) =>
      set((state) => ({
        functions: state.functions.filter((f) => f.id !== id),
      })),

    removeExpression: (id) =>
      set((state) => ({
        expressions: state.expressions.filter((e) => e.id !== id),
      })),
  
    toggleVisibility: (id) =>
      set((state) => ({
        functions: state.functions.map((f) =>
          f.id === id ? { ...f, isVisible: !f.isVisible } : f
        ),
      })),

      setActiveList: (list) =>
        set({ activeList: list }),
  
    setViewport: (newViewport) =>
      set((state) => ({
        viewport: { ...state.viewport, ...newViewport },
      })),
  }))