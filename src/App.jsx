import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import SidePanel from './components/SidePanel' // Import it!
import Dashboard from './pages/Dashboard'
import SupplyMap from './pages/SupplyMap'
import ArchDiagram from './pages/ArchDiagram'
import ExceptionDetail from './pages/ExceptionDetail'

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      <Navbar />
      <div className="flex"> {/* Added flex container */}
        <main className="flex-1 p-6 max-w-[1600px]">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/map" element={<SupplyMap />} />
            <Route path="/architecture" element={<ArchDiagram />} />
            <Route path="/exception/:id" element={<ExceptionDetail />} />
          </Routes>
        </main>
        <SidePanel /> {/* Place it here! */}
      </div>
    </div>
  )
}

export default App