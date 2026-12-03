import { Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { GameProvider } from './context/GameProvider'
import Dashboard from './pages/Dashboard'
import GameplayPage from './pages/GameplayPage'
import HowToPlay from './pages/HowToPlay'
import MissionBriefingPage from './pages/MissionBriefingPage'
import MissionSelection from './pages/MissionSelection'
import NotFound from './pages/NotFound'
import ResultsPage from './pages/ResultsPage'

/** Routes and state. The router is supplied by main.tsx (or by tests). */
export default function App() {
  return (
    <GameProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="missions" element={<MissionSelection />} />
          <Route path="mission/:id" element={<MissionBriefingPage />} />
          <Route path="mission/:id/play" element={<GameplayPage />} />
          <Route path="mission/:id/results" element={<ResultsPage />} />
          <Route path="how-to-play" element={<HowToPlay />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </GameProvider>
  )
}
