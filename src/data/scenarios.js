// CLARVUE — THE PROTOCOL · Demo scenarios.
// One deterministic week (DAYS) with different seeded event sets, so the dev
// toggle can show every state from the brief. All reuse DAYS from week.js;
// only the events (and starting phase) change.

import { DAYS, SEED_EVENTS } from './week.js'

export { DAYS }

// Days until the luteal window opens, for the Dormant state.
export const DORMANT_DAYS_UNTIL = 5

// ── No qualifying conflict ────────────────────────────────────────────────
// The heaviest-load day (Wed) carries nothing high-intensity, so the rule
// finds nothing to move → quiet acted state. Her week already fits.
const NO_CONFLICT_EVENTS = [
  { id: 'e-standup', title: 'Standup',       short: 'Standup',   type: 'work',     intensity: 2, time: '09:00', dayIndex: 0 },
  { id: 'e-walk',    title: 'Zone 2 walk',   short: 'Walk',      type: 'movement', intensity: 2, time: '18:00', dayIndex: 0 },
  { id: 'e-client',  title: 'Client review', short: 'Client',    type: 'work',     intensity: 5, time: '14:00', dayIndex: 1 },
  { id: 'e-11',      title: '1:1 · Maya',    short: '1:1 Maya',  type: 'work',     intensity: 5, time: '11:00', dayIndex: 2 },
  { id: 'e-errand',  title: 'Errands',       short: 'Errands',   type: 'life',     intensity: 3, time: '18:00', dayIndex: 2 },
  { id: 'e-deep',    title: 'Deep work',     short: 'Deep work', type: 'work',     intensity: 5, time: '10:00', dayIndex: 3 },
  { id: 'e-coffee',  title: 'Coffee · Jess', short: 'Coffee',    type: 'social',   intensity: 2, time: '10:00', dayIndex: 4 },
  { id: 'e-prep',    title: 'Meal prep',     short: 'Meal prep', type: 'life',     intensity: 2, time: '11:00', dayIndex: 5 },
  { id: 'e-yoga',    title: 'Yoga',          short: 'Yoga',      type: 'movement', intensity: 2, time: '09:00', dayIndex: 6 },
]

// ── Multiple conflicts ────────────────────────────────────────────────────
// Wednesday stacks TWO high-intensity workouts. The rule moves only the
// single highest (HIIT, 9); the Long run (8) stays — one action per window.
const MULTI_CONFLICT_EVENTS = [
  { id: 'e-standup', title: 'Standup',       short: 'Standup',   type: 'work',     intensity: 2, time: '09:00', dayIndex: 0 },
  { id: 'e-walk',    title: 'Zone 2 walk',   short: 'Walk',      type: 'movement', intensity: 2, time: '18:00', dayIndex: 0 },
  { id: 'e-client',  title: 'Client review', short: 'Client',    type: 'work',     intensity: 5, time: '14:00', dayIndex: 1 },
  { id: 'e-run',     title: 'Long run',      short: 'Long run',  type: 'workout',  intensity: 8, time: '08:00', dayIndex: 2 },
  { id: 'e-hiit',    title: 'HIIT',          short: 'HIIT',      type: 'workout',  intensity: 9, time: '18:30', dayIndex: 2 },
  { id: 'e-deep',    title: 'Deep work',     short: 'Deep work', type: 'work',     intensity: 5, time: '10:00', dayIndex: 3 },
  { id: 'e-coffee',  title: 'Coffee · Jess', short: 'Coffee',    type: 'social',   intensity: 2, time: '10:00', dayIndex: 4 },
  { id: 'e-prep',    title: 'Meal prep',     short: 'Meal prep', type: 'life',     intensity: 2, time: '11:00', dayIndex: 5 },
  { id: 'e-yoga',    title: 'Yoga',          short: 'Yoga',      type: 'movement', intensity: 2, time: '09:00', dayIndex: 6 },
]

// The scenarios exposed by the dev toggle.
export const SCENARIOS = [
  { key: 'dormant', label: 'Dormant',        mode: 'dormant' },
  { key: 'active',  label: 'Active',          mode: 'active', events: SEED_EVENTS },
  { key: 'quiet',   label: 'No conflict',     mode: 'active', events: NO_CONFLICT_EVENTS },
  { key: 'multi',   label: 'Multi-conflict',  mode: 'active', events: MULTI_CONFLICT_EVENTS },
  { key: 'acted',   label: 'Already acted',   mode: 'active', events: SEED_EVENTS, initialPhase: 'acted' },
]

export const DEFAULT_SCENARIO = 'active'
