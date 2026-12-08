// CLARVUE — inside the app. Mock data for the three tabs.
// The bank-app model: CLARVUE moves things; the app is the record of what it
// did, the week it shaped, and the limits it works inside.
// Deliberately absent: cycle charts, symptom logs, health dashboards.

// "Now" inside the app: Wednesday of the window (Day 3 of 7).
export const WINDOW_DAY = 3
export const WINDOW_LENGTH = 7
export const TODAY_INDEX = 2 // WED
export const WEEK_DATES = [15, 16, 17, 18, 19, 20, 21] // MON 15 – SUN 21 June
export const DAYS_UNTIL_NEXT = 12

// Everything CLARVUE did, newest first. Each item opens its receipt.
export const ACTIVITY = [
  {
    momentId: 'm3',
    undoKey: 'm3',
    feature: 'THE TUNNEL',
    stamp: 'TUE 11:45A',
    title: "Decided Tuesday's dinner.",
    detail: "Miso salmon bowl · 12 min · ingredients added to Sunday's list",
  },
  {
    momentId: 'm2',
    undoKey: 'm2',
    feature: 'THE PROTOCOL',
    stamp: 'MON 7:00A',
    title: "Moved Wednesday's HIIT to Friday.",
    detail: 'Friday 6:30p · recovery peaks then',
  },
]

// Tuesday's dinner, as it sits on the Week tab.
export const DINNER = {
  id: 'dinner-tue',
  dayIndex: 1,
  time: '19:00',
  title: 'Dinner · miso salmon bowl',
  momentId: 'm3',
  undoKey: 'm3',
  caption: 'Decided Tue 11:45a',
}

// What CLARVUE is allowed to do. Two levels only — Move or Never.
// There is no "ask first": asking turns an agent back into a suggestion.
export const PERMISSIONS = {
  calendars: [
    { id: 'personal', label: 'Personal calendar', on: true },
    { id: 'work', label: 'Work calendar', on: true },
  ],
  eventTypes: [
    { id: 'workouts', label: 'Workouts', rule: 'move' },
    { id: 'errands', label: 'Errands & personal tasks', rule: 'move' },
    { id: 'social', label: 'Social plans', rule: 'never' },
    { id: 'team', label: 'Team meetings', rule: 'never' },
    { id: 'client', label: 'Client meetings', rule: 'never' },
  ],
  movesPerWindow: 1,
  meals: { dinners: true, groceries: true },
  sources: [
    { id: 'wearable', label: 'Your wearable', status: 'Connected · synced 7:12a' },
    { id: 'health', label: 'Apple Health', status: 'Connected · synced 7:12a' },
  ],
  quietHours: { on: true, from: '10:00p', to: '7:00a' },
}
