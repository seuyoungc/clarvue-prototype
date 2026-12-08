// CLARVUE — THE PROTOCOL · Mock week data + deterministic rule.
// No randomness, no dates, no calendar API. Seeded so the demo is repeatable.
//
// Two independent per-day scores:
//   lutealLoad — the day's hormonal/physiological load (biology, fixed).
//   energy     — usable energy that day. Friday is the seeded peak.
// THE PROTOCOL moves the highest-intensity event OFF the highest-load day
// and ONTO the best-energy day. Deterministic end to end.

// Lane time window the week is drawn against.
export const LANE = { startMin: 8 * 60, endMin: 21 * 60 } // 08:00–21:00

// 7 days of the luteal window. Wednesday is the heaviest luteal-load day;
// Friday is the peak-energy day. (Both settled by the seed, not computed.)
export const DAYS = [
  { key: 'mon', label: 'MON', name: 'Monday',    lutealLoad: 40, energy: 55 },
  { key: 'tue', label: 'TUE', name: 'Tuesday',   lutealLoad: 58, energy: 45 },
  { key: 'wed', label: 'WED', name: 'Wednesday', lutealLoad: 88, energy: 20 }, // heaviest load
  { key: 'thu', label: 'THU', name: 'Thursday',  lutealLoad: 65, energy: 48 },
  { key: 'fri', label: 'FRI', name: 'Friday',    lutealLoad: 22, energy: 92 }, // peak energy
  { key: 'sat', label: 'SAT', name: 'Saturday',  lutealLoad: 30, energy: 70 },
  { key: 'sun', label: 'SUN', name: 'Sunday',    lutealLoad: 25, energy: 72 },
]

// intensity: 1–10. HIIT (9) on Wednesday is the single clearly-highest event.
export const SEED_EVENTS = [
  { id: 'e-standup', title: 'Standup',       short: 'Standup',   type: 'work',     intensity: 2, time: '09:00', dayIndex: 0 },
  { id: 'e-walk',    title: 'Zone 2 walk',   short: 'Walk',      type: 'movement', intensity: 2, time: '18:00', dayIndex: 0 },
  { id: 'e-client',  title: 'Client review', short: 'Client',    type: 'work',     intensity: 5, time: '14:00', dayIndex: 1 },
  { id: 'e-11',      title: '1:1 · Maya',    short: '1:1 Maya',  type: 'work',     intensity: 5, time: '11:00', dayIndex: 2 },
  { id: 'e-hiit',    title: 'HIIT',          short: 'HIIT',      type: 'workout',  intensity: 9, time: '18:30', dayIndex: 2 },
  { id: 'e-deep',    title: 'Deep work',     short: 'Deep work', type: 'work',     intensity: 5, time: '10:00', dayIndex: 3 },
  { id: 'e-coffee',  title: 'Coffee · Jess', short: 'Coffee',    type: 'social',   intensity: 2, time: '10:00', dayIndex: 4 },
  { id: 'e-prep',    title: 'Meal prep',     short: 'Meal prep', type: 'life',     intensity: 2, time: '11:00', dayIndex: 5 },
  { id: 'e-yoga',    title: 'Yoga',          short: 'Yoga',      type: 'movement', intensity: 2, time: '09:00', dayIndex: 6 },
]

// Where we are in the window when she opens the app. CLARVUE acts ahead of Wed.
export const WINDOW_LENGTH = 7
export const WINDOW_DAY = 1 // "DAY 1 OF 7"

// An event only counts as a conflict worth moving if it's genuinely
// high-intensity. Below this, the week already fits — nothing to do.
export const CONFLICT_INTENSITY = 7

export function timeToMin(t) {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

// Fraction (0–1) across the lane for a given time.
export function timeFraction(t) {
  const min = timeToMin(t)
  return (min - LANE.startMin) / (LANE.endMin - LANE.startMin)
}

export function formatTime(t) {
  const [h, m] = t.split(':').map(Number)
  const ampm = h >= 12 ? 'p' : 'a'
  const hr = h % 12 === 0 ? 12 : h % 12
  return m === 0 ? `${hr}${ampm}` : `${hr}:${String(m).padStart(2, '0')}${ampm}`
}

// THE PROTOCOL rule — pure and deterministic.
// Returns { eventId, fromIndex, toIndex } or null when nothing qualifies.
export function planProtocol(days = DAYS, events = SEED_EVENTS) {
  if (!days.length || !events.length) return null

  // 1. Heaviest luteal-load day (first max on ties).
  let heaviestIndex = 0
  for (let i = 1; i < days.length; i++) {
    if (days[i].lutealLoad > days[heaviestIndex].lutealLoad) heaviestIndex = i
  }

  // 2. Highest-intensity event sitting on that day. With more than one
  //    conflict, this picks the single highest — one action per window.
  const onDay = events.filter((e) => e.dayIndex === heaviestIndex)
  if (!onDay.length) return null
  let target = onDay[0]
  for (const e of onDay) if (e.intensity > target.intensity) target = e

  // No qualifying conflict — the week already fits the window.
  if (target.intensity < CONFLICT_INTENSITY) return null

  // 3. Best-energy day.
  let bestIndex = 0
  for (let i = 1; i < days.length; i++) {
    if (days[i].energy > days[bestIndex].energy) bestIndex = i
  }

  // Edge: the heavy day is already the best-energy day → nothing to move.
  if (bestIndex === heaviestIndex) return null

  return { eventId: target.id, fromIndex: heaviestIndex, toIndex: bestIndex }
}

// Past-tense confirmation line in CLARVUE's Protocol voice.
export function confirmationLine(plan, days = DAYS, events = SEED_EVENTS) {
  if (!plan) return null
  const ev = events.find((e) => e.id === plan.eventId)
  const from = days[plan.fromIndex].name
  const to = days[plan.toIndex].name
  return `${from}'s ${ev.title} moved to ${to}. Your energy peaks then.`
}
