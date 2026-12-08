import { useCallback, useEffect, useState } from 'react'
import { MOMENTS } from '../../data/moments.js'
import PhoneFrame from './PhoneFrame.jsx'
import LockScreen from './LockScreen.jsx'
import ReceiptSheet from './ReceiptSheet.jsx'
import DayStepper from './DayStepper.jsx'
import './week.css'

const LOGO = `${import.meta.env.BASE_URL}logo.svg`

// Page shell + all v2 state.
// The reader controls TIME (which moment she views). CLARVUE controls DECISIONS.
export default function WeekOfClarvue() {
  const [momentIndex, setMomentIndex] = useState(0)
  const [undone, setUndone] = useState(() => new Set())
  const [openSheet, setOpenSheet] = useState(null) // momentId | null

  const moment = MOMENTS[momentIndex]
  const last = MOMENTS.length - 1

  const step = useCallback(
    (delta) =>
      setMomentIndex((i) => Math.min(Math.max(i + delta, 0), MOMENTS.length - 1)),
    [],
  )

  // Arrow keys step through the week (not while a receipt is open).
  useEffect(() => {
    function onKey(e) {
      if (openSheet) return
      if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [openSheet, step])

  function closeSheet() {
    const id = openSheet
    setOpenSheet(null)
    // Return focus to the notification that owns this receipt.
    requestAnimationFrame(() => {
      document.querySelector(`[data-moment-card="${id}"]`)?.focus()
    })
  }

  // From M1's summary: jump to the moment where that action happened.
  function jumpTo(momentId) {
    const i = MOMENTS.findIndex((m) => m.id === momentId)
    if (i < 0) return
    setMomentIndex(i)
    setOpenSheet(momentId)
  }

  function undo(key) {
    setUndone((prev) => new Set(prev).add(key))
  }

  function restart() {
    setOpenSheet(null)
    setUndone(new Set())
    setMomentIndex(0)
  }

  const sheetMoment = openSheet ? MOMENTS.find((m) => m.id === openSheet) : null

  return (
    <div className="wk-page">
      <header className="wk-header">
        <img src={LOGO} alt="" aria-hidden="true" width="28" height="28" />
        <span className="wk-wordmark">CLARVUE</span>
      </header>

      <div className="wk-layout">
        <p className="wk-caption">
          <strong>A week of CLARVUE.</strong> Step through one luteal week. Tap
          any notification to see what CLARVUE did and why.
        </p>

        <PhoneFrame>
          <LockScreen
            moment={moment}
            undone={undone}
            onOpen={(id) => setOpenSheet(id)}
            inert={Boolean(sheetMoment)}
          />
          {sheetMoment && (
            <ReceiptSheet
              key={sheetMoment.id}
              moment={sheetMoment}
              undone={undone}
              onUndo={undo}
              onClose={closeSheet}
              onJump={jumpTo}
            />
          )}
        </PhoneFrame>

        <div className="wk-controls">
          <DayStepper
            moments={MOMENTS}
            index={momentIndex}
            onSelect={setMomentIndex}
            onStep={step}
          />
          <div className="wk-restart-slot">
            {momentIndex === last && (
              <button type="button" className="wk-restart" onClick={restart}>
                Restart week
              </button>
            )}
            <a className="wk-restart" href="#/app">
              Inside the app →
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
