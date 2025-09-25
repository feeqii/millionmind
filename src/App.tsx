import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { UserProvider } from './context/UserContext'
import Welcome from './pages/Welcome'
import Lesson from './pages/Lesson'
import RoomFlow from './pages/RoomFlow'
import TradingSimulator from './pages/TradingSimulator'

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen gradient-bg">
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/lesson" element={<Lesson />} />
            <Route path="/room" element={<RoomFlow />} />
            <Route path="/simulator" element={<TradingSimulator />} />
          </Routes>
        </div>
      </Router>
    </UserProvider>
  )
}

export default App