import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  DAYS,
  SEED_EVENTS,
  WINDOW_DAY,
  WINDOW_LENGTH,
  planProtocol,
  confirmationLine,
  timeFraction,
  formatTime,
} from '../data/week.js'
import './ProtocolScreen.css'

// Layout constants (mirrored in ProtocolScreen.css).
const GUTTER = 64 // px — day label + load meter column
const ROW_H = 56 // px — one day lane
const CHIP_W = 96 // px
const CHIP_H = 42 // px

const maxLoad = Math.max(...DAYS.map((d) => d.lutealLoad))
const bestEnergyIndex = DAYS.reduce(
  (best, d, i) => (d.energy > DAYS[best].energy ? i : best),
  0,
)
const heaviestIndex = DAYS.reduce(
  (h, d, i) => (d.lutealLoad > DAYS[h].lutealLoad ? i : h),
  0,
)

const SCALE_TICKS = ['08:00', '12:00', '16:00', '20:00']
const QUIET_LINE = 'Your week already fits the window.'

function intensityTier(intensity) {
  if (intensity >= 8) return 'high'
  if (intensity >= 4) return 'med'
  return 'low'
}

export default function ProtocolScreen({
  events = SEED_EVENTS,
  initialPhase = 'idle',
}) {
  const plan = useMemo(() => planProtocol(DAYS, events), [events])
  const isQuiet = plan === null // no qualifying conflict → nothing to move

  // already-acted (re-open) or quiet both start settled — no glide.
  const startsActed = initialPhase === 'acted' || isQuiet
  // phase: idle → (fading →) acting → acted. 'fading' is the reduced-motion
  // cross-fade step; normal motion skips it and glides.
  const [phase, setPhase] = useState(startsActed ? 'acted' : 'idle')
  const timers = useRef([])
  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  // Honor the OS "reduce motion" setting → cross-fade instead of glide.
  const reduced = useRef(false)
  useLayoutEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduced.current = mq.matches
    const on = () => {
      reduced.current = mq.matches
    }
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])

  // Measure the lane width so events place by real (day, time) coordinates.
  const laneRef = useRef(null)
  const [laneW, setLaneW] = useState(0)
  useLayoutEffect(() => {
    const el = laneRef.current
    if (!el) return
    const measure = () => setLaneW(el.clientWidth)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  function runProtocol() {
    if (phase !== 'idle' || !plan) return
    if (reduced.current) {
      // Cross-fade: fade out at the old slot, reposition unseen, fade in.
      setPhase('fading')
      timers.current.push(
        setTimeout(() => {
          setPhase('acting') // repositions instantly (no transform transition)
          timers.current.push(setTimeout(() => setPhase('acted'), 200))
        }, 180),
      )
    } else {
      setPhase('acting') // moved event re-targets to the peak day → CSS glide
      timers.current.push(setTimeout(() => setPhase('acted'), 420))
    }
  }

  function replay() {
    clearTimers()
    setPhase('idle')
  }

  const acted = phase === 'acted'
  const confirmationText = isQuiet
    ? QUIET_LINE
    : confirmationLine(plan, DAYS, events)

  return (
    <section className="protocol">
      <header className="protocol-head">
        <span className="protocol-kicker">THE PROTOCOL</span>
        <div className="protocol-daycount">
          DAY {WINDOW_DAY} <span className="of">OF {WINDOW_LENGTH}</span>
        </div>
        <p className="protocol-window">Luteal window active · week mapped</p>
      </header>

      {/* The week instrument — the hero. Events glide between day lanes. */}
      <div className={`week${acted && !isQuiet ? ' is-acted' : ''}`}>
        <div className="week-scale" style={{ paddingLeft: GUTTER }}>
          <div className="week-scale-lane">
            {SCALE_TICKS.map((t) => (
              <span
                key={t}
                className="tick"
                style={{ left: `${timeFraction(t) * 100}%` }}
              >
                {formatTime(t)}
              </span>
            ))}
          </div>
        </div>

        <div className="week-body" style={{ height: ROW_H * DAYS.length }}>
          {DAYS.map((d, i) => (
            <div
              key={d.key}
              className={[
                'week-row',
                i === heaviestIndex ? 'is-heavy' : '',
                i === bestEnergyIndex ? 'is-peak' : '',
              ]
                .join(' ')
                .trim()}
              style={{ height: ROW_H }}
            >
              <div className="row-gutter" style={{ width: GUTTER }}>
                <span className="row-day">{d.label}</span>
                <span className="row-load-track" aria-hidden="true">
                  <span
                    className="row-load-fill"
                    style={{ width: `${(d.lutealLoad / maxLoad) * 100}%` }}
                  />
                </span>
              </div>
              <div className="row-lane">
                {i === bestEnergyIndex && (
                  <span className="peak-tag">PEAK ENERGY</span>
                )}
              </div>
            </div>
          ))}

          {/* Events layer — absolute, aligned to the lanes. */}
          <div className="events-layer" ref={laneRef} style={{ left: GUTTER }}>
            {events.map((ev) => {
              const isMoved = plan && ev.id === plan.eventId
              // Sits at the target only once it's actually moving/landed —
              // during 'fading' it stays at the old slot (cross-fade out there).
              const atTarget =
                isMoved && (phase === 'acting' || phase === 'acted')
              const effectiveDay = atTarget ? plan.toIndex : ev.dayIndex
              const xFrac = timeFraction(ev.time)
              const usable = Math.max(laneW - CHIP_W, 0)
              const x = Math.min(Math.max(xFrac * usable, 0), usable)
              const y = effectiveDay * ROW_H + (ROW_H - CHIP_H) / 2
              const tier = intensityTier(ev.intensity)
              return (
                <div
                  key={ev.id}
                  className={[
                    'chip',
                    `chip-${tier}`,
                    isMoved ? 'chip-target' : '',
                    isMoved && phase === 'fading' ? 'is-fading' : '',
                    isMoved && phase === 'acting' ? 'is-flying' : '',
                    isMoved && acted ? 'is-acted' : '',
                  ]
                    .join(' ')
                    .trim()}
                  style={{
                    width: CHIP_W,
                    height: CHIP_H,
                    transform: `translate(${x}px, ${y}px)`,
                  }}
                >
                  <span className="chip-accent" aria-hidden="true" />
                  <span className="chip-body">
                    <span className="chip-title">{ev.short}</span>
                    <span className="chip-time">{formatTime(ev.time)}</span>
                  </span>
                  {isMoved && (
                    <span className="chip-marker" aria-hidden="true" />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Foot — control before, confirmation (done, past tense) after. */}
      <footer className="protocol-foot">
        {phase === 'idle' && plan && (
          <button
            type="button"
            className="run-btn"
            onClick={runProtocol}
            disabled={phase === 'acting'}
          >
            {phase === 'acting' ? 'RUNNING PROTOCOL' : 'RUN PROTOCOL'}
          </button>
        )}

        {acted && (
          <div
            className={`confirmation${isQuiet ? ' confirmation--quiet' : ''}`}
            role="status"
          >
            <span className="confirmation-marker" aria-hidden="true" />
            <p className="confirmation-line">{confirmationText}</p>
            {!isQuiet && (
              <button type="button" className="reset-btn" onClick={replay}>
                Replay
              </button>
            )}
          </div>
        )}
      </footer>
    </section>
  )
}
