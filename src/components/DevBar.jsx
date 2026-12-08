import './DevBar.css'

// Dev-facing scenario switcher. Not product UI — a demo/case-study control
// to show every state on demand.
export default function DevBar({ scenarios, current, onSelect }) {
  return (
    <div className="devbar" role="toolbar" aria-label="Demo states">
      <span className="devbar-tag">DEMO</span>
      <div className="devbar-btns">
        {scenarios.map((s) => (
          <button
            key={s.key}
            type="button"
            className={`devbar-btn${s.key === current ? ' is-on' : ''}`}
            aria-pressed={s.key === current}
            onClick={() => onSelect(s.key)}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  )
}
