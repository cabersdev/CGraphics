import { create } from 'zustand';

// Mathematical function definition
interface FunctionDef {
    id: string // unique identifier for the function
    expression: string // mathematical expression of the function
    color: string // color of the function
    isVisible: boolean // whether the function is visible
}

// Describes the state of the app
interface AppState {
    functions: FunctionDef[]
    // The viewport is the visible area of the graph
    viewport: {
        xMin: number
        xMax: number
        yMin: number
        yMax: number
    }

    // Actions
    addFunction: (functionDef: FunctionDef) => void
    removeFunction: (id: string) => void
    toggleVisibility: (id: string) => void
    setViewport: (newViewport: Partial<AppState['viewport']>) => void
}

export const useAppStore = create<AppState>((set) => ({
    functions: [],
    viewport: { xMin: -10, xMax: 10, yMin: -10, yMax: 10 },
  
  
    addFunction: (expr: FunctionDef) =>
      set((state) => ({
        functions: [
          ...state.functions,
          {
            id: crypto.randomUUID(),
            expression: expr.expression,
            color: expr.color,
            isVisible: true,
          },
        ],
      })),
  
    removeFunction: (id) =>
      set((state) => ({
        functions: state.functions.filter((f) => f.id !== id),
      })),
  
    toggleVisibility: (id) =>
      set((state) => ({
        functions: state.functions.map((f) =>
          f.id === id ? { ...f, isVisible: !f.isVisible } : f
        ),
      })),
  
    setViewport: (newViewport) =>
      set((state) => ({
        viewport: { ...state.viewport, ...newViewport },
      })),
  }))