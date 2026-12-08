// Permissions: "What is CLARVUE allowed to do?"
// Trust and autonomy as a design surface. Two levels per event type — Move or
// Never. No "ask first": asking would turn the agent back into a suggestion.
export default function PermissionsTab({ perms, setPerms }) {
  const set = (patch) => setPerms((p) => ({ ...p, ...patch }))

  return (
    <>
      <h1 className="ap-title">Permissions</h1>
      <p className="ap-status">What CLARVUE is allowed to do.</p>

      <Group title="CALENDARS" note="Calendars CLARVUE can move events in.">
        {perms.calendars.map((c) => (
          <Row key={c.id} label={c.label}>
            <Toggle
              label={c.label}
              on={c.on}
              onChange={(on) =>
                set({
                  calendars: perms.calendars.map((x) => (x.id === c.id ? { ...x, on } : x)),
                })
              }
            />
          </Row>
        ))}
      </Group>

      <Group
        title="WHAT IT MAY MOVE"
        note="There is no “ask first.” CLARVUE acts inside these limits, and every action can be undone from Activity."
      >
        {perms.eventTypes.map((t) => (
          <Row key={t.id} label={t.label}>
            <Choice
              label={t.label}
              value={t.rule}
              onChange={(rule) =>
                set({
                  eventTypes: perms.eventTypes.map((x) => (x.id === t.id ? { ...x, rule } : x)),
                })
              }
            />
          </Row>
        ))}
        <Row label="Moves per window">
          <Counter
            value={perms.movesPerWindow}
            min={1}
            max={3}
            onChange={(movesPerWindow) => set({ movesPerWindow })}
          />
        </Row>
      </Group>

      <Group title="MEALS · THE TUNNEL">
        <Row label="Decide dinners in the window">
          <Toggle
            label="Decide dinners in the window"
            on={perms.meals.dinners}
            onChange={(dinners) => set({ meals: { ...perms.meals, dinners } })}
          />
        </Row>
        <Row label="Add ingredients to my list">
          <Toggle
            label="Add ingredients to my list"
            on={perms.meals.dinners && perms.meals.groceries}
            disabled={!perms.meals.dinners}
            onChange={(groceries) => set({ meals: { ...perms.meals, groceries } })}
          />
        </Row>
      </Group>

      <Group
        title="DATA SOURCES"
        note="Used as evidence for each action. Never shown as charts."
      >
        {perms.sources.map((s) => (
          <Row key={s.id} label={s.label} sub={s.status} />
        ))}
      </Group>

      <Group title="QUIET HOURS" note="No notifications during these hours. Actions still happen.">
        <Row
          label="Quiet hours"
          sub={`${perms.quietHours.from} – ${perms.quietHours.to}`}
          subMono
        >
          <Toggle
            label="Quiet hours"
            on={perms.quietHours.on}
            onChange={(on) => set({ quietHours: { ...perms.quietHours, on } })}
          />
        </Row>
      </Group>
    </>
  )
}

function Group({ title, note, children }) {
  return (
    <section className="ap-group">
      <h2 className="ap-section">{title}</h2>
      <div className="ap-rows">{children}</div>
      {note && <p className="ap-note">{note}</p>}
    </section>
  )
}

function Row({ label, sub, subMono, children }) {
  return (
    <div className="ap-row">
      <span className="ap-row-text">
        <span className="ap-row-label">{label}</span>
        {sub && <span className={`ap-row-sub${subMono ? ' ap-mono' : ''}`}>{sub}</span>}
      </span>
      {children}
    </div>
  )
}

function Toggle({ label, on, onChange, disabled }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      className={`ap-switch${on ? ' is-on' : ''}`}
      onClick={() => onChange(!on)}
    >
      <span className="ap-switch-track">
        <span className="ap-switch-knob" />
      </span>
    </button>
  )
}

function Choice({ label, value, onChange }) {
  return (
    <div className="ap-choice" role="radiogroup" aria-label={label}>
      {[
        ['move', 'Move'],
        ['never', 'Never'],
      ].map(([v, text]) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          className={`ap-choice-btn${value === v ? ' is-on' : ''}`}
          onClick={() => onChange(v)}
        >
          {text}
        </button>
      ))}
    </div>
  )
}

function Counter({ value, min, max, onChange }) {
  return (
    <div className="ap-counter">
      <button
        type="button"
        className="ap-counter-btn"
        aria-label="Fewer moves per window"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <span className="ap-mono ap-counter-value" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="ap-counter-btn"
        aria-label="More moves per window"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  )
}
