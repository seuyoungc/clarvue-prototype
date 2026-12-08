import { DAYS, SEED_EVENTS, formatTime, timeToMin } from '../../data/week.js'
import { HIIT, PLAN } from '../../data/moments.js'
import { DAYS_UNTIL_NEXT, DINNER, TODAY_INDEX, WEEK_DATES } from '../../data/app.js'

// Week: the calendar as a vertical agenda, view only. CLARVUE's moves are
// marked in silver and open their receipt. Nothing can be dragged.
export default function WeekTab({ mode, undone, onOpen }) {
  if (mode === 'dormant') {
    return (
      <>
        <h1 className="ap-title">Week</h1>
        <p className="ap-status">
          Next window opens in <span className="ap-mono">{DAYS_UNTIL_NEXT}</span> days.
        </p>
        <p className="ap-empty">
          Nothing has moved. CLARVUE marks its moves here, in silver, once your
          window opens.
        </p>
      </>
    )
  }

  const moveKept = !undone.has('m2')
  const mealKept = !undone.has(DINNER.undoKey)

  function itemsFor(i) {
    const items = SEED_EVENTS.filter((e) => e.dayIndex === i && e.id !== HIIT.id).map(
      (e) => ({ id: e.id, time: e.time, title: e.title }),
    )
    const hiitDay = moveKept ? PLAN.toIndex : PLAN.fromIndex
    if (i === hiitDay) {
      items.push({
        id: HIIT.id,
        time: HIIT.time,
        title: HIIT.title,
        ...(moveKept && { acted: true, momentId: 'm2', caption: 'Moved here Mon 7:00a' }),
      })
    }
    if (moveKept && i === PLAN.fromIndex) {
      items.push({ id: 'ghost-hiit', time: HIIT.time, title: HIIT.title, ghost: 'Moved to Fri 6:30p' })
    }
    if (mealKept && i === DINNER.dayIndex) {
      items.push({ ...DINNER, acted: true })
    }
    return items.sort((a, b) => timeToMin(a.time) - timeToMin(b.time))
  }

  return (
    <>
      <h1 className="ap-title">Week</h1>
      <p className="ap-status">
        <span className="ap-mono">JUN 15–21</span> · View only. CLARVUE does the moving.
      </p>

      <div className="ap-week">
        {DAYS.map((d, i) => {
          const items = itemsFor(i)
          const past = i < TODAY_INDEX
          return (
            <section
              key={d.key}
              className={`ap-day${i === TODAY_INDEX ? ' is-today' : ''}${past ? ' is-past' : ''}`}
              aria-label={`${d.name} ${WEEK_DATES[i]} June`}
            >
              <div className="ap-day-head">
                <span className="ap-day-name">{d.label}</span>
                <span className="ap-day-date">{WEEK_DATES[i]}</span>
                {i === TODAY_INDEX && <span className="ap-today">TODAY</span>}
              </div>
              {items.length === 0 ? (
                <p className="ap-day-empty">Open</p>
              ) : (
                <ul className="ap-events">
                  {items.map((it) => (
                    <li key={it.id}>
                      {it.ghost ? (
                        <div className="ap-event is-ghost">
                          <span className="ap-event-time">{formatTime(it.time)}</span>
                          <span className="ap-event-body">
                            <span className="ap-event-title">{it.title}</span>
                            <span className="ap-event-caption">{it.ghost}</span>
                          </span>
                        </div>
                      ) : it.acted ? (
                        <button
                          type="button"
                          className="ap-event is-acted"
                          data-receipt-trigger={it.momentId}
                          onClick={() => onOpen(it.momentId)}
                        >
                          <span className="ap-event-time">{formatTime(it.time)}</span>
                          <span className="ap-event-body">
                            <span className="ap-event-title">{it.title}</span>
                            <span className="ap-event-caption">{it.caption}</span>
                          </span>
                          <span className="ap-event-dot" aria-hidden="true" />
                        </button>
                      ) : (
                        <div className="ap-event">
                          <span className="ap-event-time">{formatTime(it.time)}</span>
                          <span className="ap-event-body">
                            <span className="ap-event-title">{it.title}</span>
                          </span>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )
        })}
      </div>
    </>
  )
}
