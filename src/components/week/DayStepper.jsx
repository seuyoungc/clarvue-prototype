// The reader controls time. Six moments, prev/next arrows, a progress line.
// Dormant / window / closing chips carry the state of the week.
export default function DayStepper({ moments, index, onSelect, onStep }) {
  const last = moments.length - 1
  const progress = (index / last) * 100

  return (
    <nav className="wk-stepper" aria-label="Moments in the week">
      <div className="wk-stepper-row">
        <button
          type="button"
          className="wk-step-arrow"
          onClick={() => onStep(-1)}
          disabled={index === 0}
          aria-label="Previous moment"
        >
          <Chevron dir="left" />
        </button>

        <ol className="wk-step-chips">
          {moments.map((m, i) => (
            <li key={m.id}>
              <button
                type="button"
                className={`wk-step-chip wk-step-chip--${m.phase}${
                  i === index ? ' is-current' : ''
                }`}
                onClick={() => onSelect(i)}
                aria-current={i === index ? 'step' : undefined}
                aria-label={`${m.date}, ${m.time} ${m.meridiem}`}
              >
                {m.step}
              </button>
            </li>
          ))}
        </ol>

        <button
          type="button"
          className="wk-step-arrow"
          onClick={() => onStep(1)}
          disabled={index === last}
          aria-label="Next moment"
        >
          <Chevron dir="right" />
        </button>
      </div>

      <div className="wk-step-track" aria-hidden="true">
        <span className="wk-step-fill" style={{ width: `${progress}%` }} />
      </div>
    </nav>
  )
}

function Chevron({ dir }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d={dir === 'left' ? 'M10 3 L5 8 L10 13' : 'M6 3 L11 8 L6 13'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
