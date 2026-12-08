import { useEffect, useRef, useState } from 'react'
import { SEED_EVENTS } from '../../data/week.js'
import { ACTIONS, DEFAULT_SOURCE, HIIT, MOMENTS, PLAN } from '../../data/moments.js'
import AgendaMini from './AgendaMini.jsx'

const HOLD_MS = 400 // moved block sits at its original day first
const GLIDE_MS = 300 // matches --dur-base transform transition
const FADE_OUT_MS = 180 // reduced-motion cross-fade, out half

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// The receipt: what changed, the visible move, why, and Undo.
// role="dialog", focus-trapped; closes on ✕, scrim tap, swipe down or Esc.
// Reused by the in-app Activity / Week tabs: `theme` overrides the surface,
// `canUndo={false}` once the window has closed.
export default function ReceiptSheet({
  moment,
  undone,
  onUndo,
  onClose,
  onJump,
  theme: themeOverride,
  canUndo = true,
}) {
  const { receipt } = moment
  const sheetRef = useRef(null)
  const closeRef = useRef(null)
  const isUndone = Boolean(moment.undoKey && undone.has(moment.undoKey))
  const theme = themeOverride ?? (moment.phase === 'window' ? 'light' : 'dark')
  const headline = receipt.headline ? receipt.headline(undone) : moment.title(undone)

  // ── The move (M2): HIIT shown on WED, glides to FRI, then silver lands ──
  const startUndone = useRef(isUndone).current
  const [pos, setPos] = useState('from') // 'from' (WED) | 'to' (FRI)
  const [landed, setLanded] = useState(false) // silver marker visible
  const [fading, setFading] = useState(false)
  const [moving, setMoving] = useState(false)
  const timers = useRef([])
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  function glideTo(target, then) {
    if (prefersReducedMotion()) {
      setFading(true)
      later(() => {
        setPos(target)
        setFading(false)
        then?.()
      }, FADE_OUT_MS)
    } else {
      setMoving(true)
      setPos(target)
      later(() => {
        setMoving(false)
        then?.()
      }, GLIDE_MS)
    }
  }

  useEffect(() => {
    if (receipt.kind === 'move' && !startUndone) {
      later(() => glideTo('to', () => setLanded(true)), HOLD_MS)
    }
    const t = timers.current
    return () => {
      t.forEach(clearTimeout)
      t.length = 0
    }
    // mount-only: the glide plays once per opening
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleUndo() {
    // Undo during the opening hold/glide cancels the pending move.
    timers.current.forEach(clearTimeout)
    timers.current.length = 0
    if (receipt.kind === 'move') {
      setLanded(false) // silver leaves first, then the glide reverses
      glideTo('from')
    }
    onUndo(moment.undoKey)
    // Keep focus inside the dialog once the Undo button is replaced.
    requestAnimationFrame(() => closeRef.current?.focus())
  }

  // ── Focus: move in on open, trap Tab, Esc closes ──
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })
  useEffect(() => {
    closeRef.current?.focus()
    function onKey(e) {
      if (e.key === 'Escape') {
        e.preventDefault()
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab') return
      const nodes = sheetRef.current?.querySelectorAll(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      )
      if (!nodes?.length) return
      const first = nodes[0]
      const lastNode = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        lastNode.focus()
      } else if (!e.shiftKey && document.activeElement === lastNode) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  // ── Swipe down to close (drag from the handle/header) ──
  const drag = useRef(null)
  const [dragY, setDragY] = useState(0)
  function onPointerDown(e) {
    if (e.target.closest('button')) return
    drag.current = { y: e.clientY, id: e.pointerId }
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  function onPointerMove(e) {
    if (!drag.current) return
    setDragY(Math.max(0, e.clientY - drag.current.y))
  }
  function onPointerUp() {
    if (!drag.current) return
    drag.current = null
    if (dragY > 80) onClose()
    else setDragY(0)
  }

  const titleId = `wk-receipt-title-${moment.id}`

  return (
    <div className={`wk-sheet-layer wk-sheet-layer--${theme}`}>
      <div className="wk-scrim" onClick={onClose} aria-hidden="true" />
      <section
        ref={sheetRef}
        className="wk-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        style={dragY ? { transform: `translateY(${dragY}px)`, transition: 'none' } : undefined}
      >
        <div
          className="wk-sheet-grab"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <span className="wk-sheet-handle" aria-hidden="true" />
          <div className="wk-sheet-head">
            <span className="wk-feature-label">{moment.feature}</span>
            <span className="wk-stamp">{moment.stamp}</span>
            <button
              ref={closeRef}
              type="button"
              className="wk-close"
              onClick={onClose}
              aria-label="Close receipt"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path
                  d="M2 2 L12 12 M12 2 L2 12"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="wk-sheet-body">
          <h2 className="wk-headline" id={titleId}>
            {headline}
          </h2>

          {receipt.kind === 'summary' && <SummaryList undone={undone} onJump={onJump} />}

          {receipt.kind === 'move' && (
            <AgendaMini
              dayIndices={receipt.dayIndices}
              items={SEED_EVENTS.map((ev) =>
                ev.id === HIIT.id
                  ? {
                      ...ev,
                      dayIndex: pos === 'to' ? PLAN.toIndex : PLAN.fromIndex,
                      markable: true,
                      acted: landed,
                      fading,
                      moving,
                    }
                  : ev,
              )}
            />
          )}

          {receipt.kind === 'day' && (
            <DayAgenda dayIndex={receipt.dayIndex} undone={undone} />
          )}

          {receipt.kind === 'meal' && <MealCard meal={receipt.meal} acted={!isUndone} />}

          {receipt.kind === 'closing' && <ClosingList undone={undone} />}

          {receipt.why && (
            <section className="wk-why" aria-label="Why">
              <span className="wk-section-label">WHY</span>
              <dl className="wk-signals">
                {receipt.why.slice(0, 3).map((s) => (
                  <div className="wk-signal" key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
              {receipt.whySentence && <p className="wk-why-line">{receipt.whySentence}</p>}
              <p className="wk-source">{receipt.source ?? DEFAULT_SOURCE}</p>
            </section>
          )}

          {moment.undoKey &&
            (isUndone ? (
              <p className="wk-undone-line" role="status">
                {moment.undoneLine}
              </p>
            ) : canUndo ? (
              <button type="button" className="wk-undo" onClick={handleUndo}>
                Undo
              </button>
            ) : (
              <p className="wk-undone-line">Kept. The window has closed.</p>
            ))}
        </div>
      </section>
    </div>
  )
}

// M1: the two actions, each jumps to the moment it happened.
function SummaryList({ undone, onJump }) {
  return (
    <ul className="wk-actions">
      {ACTIONS.map((a) => {
        const off = undone.has(a.key)
        const when = MOMENTS.find((m) => m.id === a.momentId)
        return (
          <li key={a.key}>
            <button
              type="button"
              className={`wk-action${off ? '' : ' is-acted'}`}
              onClick={() => onJump(a.momentId)}
            >
              <span className="wk-action-text">
                <span className="wk-feature-label">{a.feature}</span>
                <span className="wk-action-line">{a.line}</span>
              </span>
              {off ? (
                <span className="wk-tag-undone">UNDONE</span>
              ) : (
                <span className="wk-stamp">{when.step}</span>
              )}
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M6 3 L11 8 L6 13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

// M4 / M5: a single day. Where the HIIT is depends on whether M2 was undone.
function DayAgenda({ dayIndex, undone }) {
  const moveKept = !undone.has('m2')
  const items = SEED_EVENTS.filter((ev) => ev.id !== HIIT.id)
  const ghosts = []
  if (moveKept) {
    items.push({ ...HIIT, dayIndex: PLAN.toIndex, markable: true, acted: true })
    ghosts.push({
      id: 'ghost-hiit',
      dayIndex: PLAN.fromIndex,
      time: HIIT.time,
      caption: 'moved Mon 7:00a',
    })
  } else {
    items.push(HIIT)
  }
  return <AgendaMini dayIndices={[dayIndex]} items={items} ghosts={ghosts} />
}

function MealCard({ meal, acted }) {
  return (
    <div className={`wk-meal${acted ? ' is-acted' : ' is-undone'}`}>
      <div className="wk-meal-top">
        <span className="wk-meal-name">{meal.name}</span>
        <span className="wk-chip-data">{meal.prep}</span>
      </div>
      <span className="wk-meal-macros">{meal.macros}</span>
    </div>
  )
}

// M6: the week's actions with their status. No score, no streak.
function ClosingList({ undone }) {
  return (
    <ul className="wk-ledger">
      {ACTIONS.map((a) => {
        const off = undone.has(a.key)
        return (
          <li key={a.key} className={`wk-ledger-row${off ? '' : ' is-acted'}`}>
            <span className="wk-ledger-dot" aria-hidden="true" />
            <span className="wk-action-line">{a.line}</span>
            <span className="wk-ledger-status">{off ? 'undone' : 'kept'}</span>
          </li>
        )
      })}
    </ul>
  )
}
