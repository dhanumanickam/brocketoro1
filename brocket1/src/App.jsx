import './App.css'
import BracketoroPage from './BracketoroPage'
import CostEstimate from './CostEstimate'
import CreateTournament from './CreateTournament'
import Dashboard from './dash'
import PoolFixtures from './phaseView'
import RoundConfig from './RoundConfig'
import TournamentSetup from './SimulationPreview'
import TournamentPhases from './TournamentPhases'
import TournamentSummary from './TournamentSummary'
import Bracketoro from './tourpage'
import TournamentsPage from './tourpage'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Bracketoro/>} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route  path='/Tournament' element={<CreateTournament/>}/>
        <Route  path='/Roundconfig' element={<RoundConfig/>}/>
        <Route  path='/TournamentPhases' element={<TournamentPhases/>}/>
        <Route  path='/CostEstimate' element={<CostEstimate/>}/>
        <Route  path='/BracketoroPage' element={<BracketoroPage/>}/>
        <Route  path='/TournamentSetup' element={<TournamentSetup/>}/>
        <Route  path='/PoolFixtures' element={<PoolFixtures/>}/>
        <Route path='/TournamentSummary' element={<TournamentSummary/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
