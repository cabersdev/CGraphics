import './App.css'
import './index.css'
import { GraphCanvas } from './components/graph/GraphCanvas'
import Sidebar from './components/layout/Sidebar'

function App() {

  return (
      <div className="flex h-screen w-screen overflow-hidden">
        <Sidebar />
  
        <div className="flex-1 bg-background">
          <GraphCanvas />
        </div>
      </div>
    )
}

export default App
