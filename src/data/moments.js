// CLARVUE — "A Week of CLARVUE" (v2) · the six moments.
//
// Rule R1: every notification reports an action already taken (past tense)
// or a state that results from one. Never a forecast, warning or suggestion.
// Rule R2: the only action control anywhere is Undo.
//
// Copy that depends on the reader's choices is a function of `undone`
// (a Set of action keys: 'm2' | 'm3').

import { DAYS, SEED_EVENTS, planProtocol } from './week.js'

// THE PROTOCOL's single move this window: HIIT, WED → FRI (deterministic).
export const PLAN = planProtocol(DAYS, SEED_EVENTS)
export const HIIT = SEED_EVENTS.find((e) => e.id === PLAN.eventId)

export const DEFAULT_SOURCE = 'Source: your wearable · last 3 nights'

// The week's two actions. M1 previews them, M6 closes the books on them.
export const ACTIONS = [
  {
    key: 'm2',
    momentId: 'm2',
    feature: 'THE PROTOCOL',
    line: "Wednesday's HIIT → Friday 6:30p",
  },
  {
    key: 'm3',
    momentId: 'm3',
    feature: 'THE TUNNEL',
    line: 'Tuesday–Thursday dinners decided',
  },
]

// phase drives the lock-screen surface (R6):
//   dormant → Cipher Green · window → Chrome White · closing → back to Cipher Green
export const MOMENTS = [
  {
    id: 'm1',
    step: 'SUN',
    phase: 'dormant',
    time: '9:02',
    meridiem: 'PM',
    date: 'Sunday, June 14',
    stamp: 'SUN 9:02P',
    feature: 'WINDOW',
    title: () => 'Your window opens Tuesday. 2 changes made to your week.',
    body: 'Tap to see what moved.',
    acted: () => true,
    undoKey: null,
    receipt: {
      kind: 'summary',
      headline: () => '2 changes, made ahead of your window.',
      why: [
        { label: 'Temperature shift', value: '+0.3°C, 3 nights' },
        { label: 'Resting heart rate', value: '+6 bpm vs. baseline' },
        { label: 'Cycle history', value: 'window opens day 22' },
      ],
      whySentence:
        'These signals put your window two days out. Changes were made before it starts.',
    },
  },
  {
    id: 'm2',
    step: 'MON',
    phase: 'window',
    time: '7:00',
    meridiem: 'AM',
    date: 'Monday, June 15',
    stamp: 'MON 7:00A',
    feature: 'THE PROTOCOL',
    title: () => "Wednesday's HIIT moved to Friday 6:30p.",
    body: 'Recovery peaks then.',
    acted: (u) => !u.has('m2'),
    undoKey: 'm2',
    undoneLine: "Undone. CLARVUE won't move this event again this window.",
    receipt: {
      kind: 'move',
      dayIndices: [0, 1, 2, 3, 4], // MON–FRI
      why: [
        { label: 'Wednesday load', value: '88 / 100 — heaviest this week' },
        { label: 'HRV', value: '−18% vs. baseline' },
        { label: 'Friday recovery', value: '92 / 100 — highest this week' },
      ],
      whySentence:
        'High intensity on your heaviest day costs more recovery. Friday absorbs it.',
    },
  },
  {
    id: 'm3',
    step: 'TUE',
    phase: 'window',
    time: '11:45',
    meridiem: 'AM',
    date: 'Tuesday, June 16',
    stamp: 'TUE 11:45A',
    feature: 'THE TUNNEL',
    title: () => "Tonight's dinner is decided: miso salmon bowl. 12 min.",
    body: "Ingredients were added to Sunday's list.",
    acted: (u) => !u.has('m3'),
    undoKey: 'm3',
    undoneLine: 'Undone. Tonight is open.',
    receipt: {
      kind: 'meal',
      meal: {
        name: 'Miso salmon bowl',
        prep: '12 MIN',
        macros: 'P 38g · Mg 120mg · Fiber 9g',
      },
      why: [
        { label: 'Sleep', value: '6h 12m — 48 min under your average' },
        { label: 'Decision load today', value: '3 meetings after 2p' },
      ],
      whySentence: 'Decisions cost more on short sleep. This one is already made.',
      source: 'Source: your wearable · last 3 nights · your calendar',
    },
  },
  {
    id: 'm4',
    step: 'WED',
    phase: 'window',
    time: '7:30',
    meridiem: 'AM',
    date: 'Wednesday, June 17',
    stamp: 'WED 7:30A',
    feature: 'THE PROTOCOL',
    title: (u) =>
      u.has('m2')
        ? 'Today is your heaviest day. HIIT stays at 6:30p, as you chose.'
        : 'Today is your heaviest day. Nothing high-intensity is left on it.',
    body: 'Lightest load: after 3p.',
    acted: (u) => !u.has('m2'),
    undoKey: null,
    receipt: {
      kind: 'day',
      dayIndex: 2,
      why: [
        { label: 'Luteal load', value: '88 / 100' },
        { label: 'Energy', value: '20 / 100' },
      ],
    },
  },
  {
    id: 'm5',
    step: 'FRI',
    phase: 'window',
    time: '6:00',
    meridiem: 'PM',
    date: 'Friday, June 19',
    stamp: 'FRI 6:00P',
    feature: 'THE PROTOCOL',
    title: (u) =>
      u.has('m2')
        ? 'Recovery is at its weekly high today.'
        : 'HIIT at 6:30p — moved here Monday. Recovery is at its weekly high.',
    body: '92 / 100.',
    acted: (u) => !u.has('m2'),
    undoKey: null,
    receipt: {
      kind: 'day',
      dayIndex: 4,
      why: [
        { label: 'Recovery', value: '92 / 100' },
        { label: 'Resting heart rate', value: 'back to baseline' },
      ],
    },
  },
  {
    id: 'm6',
    step: 'SUN',
    phase: 'closing',
    time: '8:00',
    meridiem: 'PM',
    date: 'Sunday, June 21',
    stamp: 'SUN 8:00P',
    feature: 'WINDOW',
    title: (u) => `Window closed. 2 actions taken, ${u.size} undone.`,
    body: 'CLARVUE is quiet until your next window.',
    acted: () => false, // a closing state, not an action
    undoKey: null,
    receipt: { kind: 'closing' },
  },
]
