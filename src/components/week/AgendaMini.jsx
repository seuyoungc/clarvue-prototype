import { DAYS, timeFraction, formatTime } from '../../data/week.js'

// Compact portrait agenda: one row per day, events as blocks placed by time.
// Same approach as v1: blocks are absolutely positioned and a day change is a
// CSS transform transition, so moving an item between days IS the glide.
const ROW_H = 48
const BLOCK_H = 34
const BLOCK_W = 68

export default function AgendaMini({ dayIndices, items = [], ghosts = [] }) {
  const rowOf = (dayIndex) => dayIndices.indexOf(dayIndex)
  const y = (dayIndex) => rowOf(dayIndex) * ROW_H + (ROW_H - BLOCK_H) / 2
  const left = (time) => `calc((100% - ${BLOCK_W}px) * ${timeFraction(time).toFixed(3)})`

  return (
    <div className="wk-agenda" style={{ height: ROW_H * dayIndices.length }}>
      {dayIndices.map((d, r) => (
        <div
          key={DAYS[d].key}
          className="wk-agenda-row"
          style={{ top: r * ROW_H, height: ROW_H }}
        >
          <span className="wk-agenda-day">{DAYS[d].label}</span>
        </div>
      ))}

      <div className="wk-agenda-lane">
        {ghosts
          .filter((g) => rowOf(g.dayIndex) >= 0)
          .map((g) => (
            <div
              key={g.id}
              className="wk-agenda-ghost"
              style={{
                left: left(g.time),
                width: BLOCK_W,
                height: BLOCK_H,
                transform: `translateY(${y(g.dayIndex)}px)`,
              }}
            >
              <span className="wk-agenda-ghost-caption">
                {g.caption.split(' ')[0]}
                <br />
                {g.caption.split(' ').slice(1).join(' ')}
              </span>
            </div>
          ))}

        {items
          .filter((it) => rowOf(it.dayIndex) >= 0)
          .map((it) => (
            <div
              key={it.id}
              className={[
                'wk-block',
                it.acted ? 'is-acted' : '',
                it.fading ? 'is-fading' : '',
                it.moving ? 'is-moving' : '',
              ]
                .join(' ')
                .trim()}
              style={{
                left: left(it.time),
                width: BLOCK_W,
                height: BLOCK_H,
                transform: `translateY(${y(it.dayIndex)}px)`,
              }}
            >
              <span className="wk-block-title">{it.short}</span>
              <span className="wk-block-time">{formatTime(it.time)}</span>
              {it.markable && (
                <span className="wk-block-marker" aria-hidden="true" />
              )}
            </div>
          ))}
      </div>
    </div>
  )
}
