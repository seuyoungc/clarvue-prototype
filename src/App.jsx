import { useState } from 'react'
import TopBar from './components/TopBar.jsx'
import ProtocolScreen from './components/ProtocolScreen.jsx'
import DormantScreen from './components/DormantScreen.jsx'
import DevBar from './components/DevBar.jsx'
import {
  SCENARIOS,
  DEFAULT_SCENARIO,
  DORMANT_DAYS_UNTIL,
} from './data/scenarios.js'
import './App.css'

export default function App() {
  const [key, setKey] = useState(DEFAULT_SCENARIO)
  const scenario = SCENARIOS.find((s) => s.key === key) ?? SCENARIOS[0]
  const isDormant = scenario.mode === 'dormant'

  return (
    <div className="cv-app">
      <TopBar state={isDormant ? 'dormant' : 'active'} />
      <main className={`cv-stage${isDormant ? '' : ' cv-stage--active'}`}>
        {isDormant ? (
          <DormantScreen daysUntil={DORMANT_DAYS_UNTIL} />
        ) : (
          // key remounts the screen per scenario → fresh phase, no stale state.
          <ProtocolScreen
            key={scenario.key}
            events={scenario.events}
            initialPhase={scenario.initialPhase}
          />
        )}
      </main>
      <DevBar scenarios={SCENARIOS} current={key} onSelect={setKey} />
    </div>
  )
}
