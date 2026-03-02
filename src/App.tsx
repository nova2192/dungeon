import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import JoinPartyPage from './pages/JoinPartyPage'
import PremiumPage from './pages/PremiumPage'
import CreatePartyPage from './pages/CreatePartyPage'
import SoloPage from './pages/SoloPage'
import GamePage from './pages/GamePage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/solo" element={<SoloPage />} />
      <Route path="/solo/game" element={<GamePage />} />
      <Route path="/party/create" element={<CreatePartyPage />} />
      <Route path="/party/join" element={<JoinPartyPage />} />
      <Route path="/premium" element={<PremiumPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
