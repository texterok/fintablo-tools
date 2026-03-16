import { useState } from 'react'
import type { Page } from './types'
import { Landing } from './components/Landing'
import { CashGapCalculator } from './components/CashGapCalculator'
import { ScenarioCalculator } from './components/ScenarioCalculator'
import { LeadForm } from './components/LeadForm'

export default function App() {
  const [page, setPage] = useState<Page>('landing')
  const [showLead, setShowLead] = useState(false)

  return (
    <>
      {page === 'landing' && <Landing onNavigate={setPage} />}
      {page === 'cash-gap' && (
        <CashGapCalculator onNavigate={setPage} onShowLead={() => setShowLead(true)} />
      )}
      {page === 'scenario' && (
        <ScenarioCalculator onNavigate={setPage} onShowLead={() => setShowLead(true)} />
      )}
      {showLead && <LeadForm onClose={() => setShowLead(false)} />}
    </>
  )
}
