import './App.css'
import './index.css'
import { GraphCanvas } from './components/graph/GraphCanvas'
import { ExpressionInput } from './components/expressions/ExpressionInput'
import { ExpressionList } from './components/expressions/ExpressionList'

function App() {

  return (
      <div className="flex h-screen w-screen overflow-hidden">
        <div className="w-80 flex flex-col border-r bg-background">
          <div className="p-3 border-b">
            <h2 className="font-semibold text-lg">Functions</h2>
            <p className="text-sm text-muted-foreground">
              Insert functions in x
            </p>
          </div>
          <ExpressionInput />
          <div className="flex-1 overflow-y-auto">
            <ExpressionList />
          </div>
        </div>
  
        <div className="flex-1 bg-white">
          <GraphCanvas />
        </div>
      </div>
    )
}

export default App
