# CLARVUE — THE PROTOCOL

A focused prototype of **THE PROTOCOL**: a cycle-aware AI agent that reschedules a
task on your calendar *for* you, before the luteal window disrupts it — and presents
it as already done, never as a suggestion.

CLARVUE is not a period tracker. It's a precision agent for the one week a month that
high-performing routines break down. This iteration builds a single, standalone screen
that makes the agency **real and visible**: you open the app and find CLARVUE has
already moved your workout to a better day.

> The pivot moment: *"wait — it already moved my workout?"*

## The finding this responds to

Earlier maze testing (~7–9 completions) falsified the idea that agency could come from
copy alone:

- **~71%** read the briefing as a *suggestion*, not an action already taken.
- **~72%** read the product as a *wellness tracker*, not an agent.

Copy that *described* agency wasn't enough. So this iteration makes the agency a thing
that happens on screen: a calendar reschedule the app performs on its own, with a
single silver moment marking that CLARVUE acted. The test for success is behavioral —
shown the screen cold, a viewer should say *"it already moved my workout?"* (pivot
achieved), not *"it's suggesting I move my workout"* (still MVP).

## How it works — mock data + deterministic rule

No OAuth, no backend, no API keys, no real calendar. Everything runs on seeded local
data with a pure, deterministic rule, so the demo is identical every time.

- **Mock week** (`src/data/week.js`) — 7 days of the luteal window, each with a
  `lutealLoad` (hormonal load, fixed) and an `energy` score, plus seeded events
  (title, type, intensity, time). Wednesday is seeded as the heaviest-load day and
  carries a high-intensity HIIT; Friday is the peak-energy day.
- **The rule** (`planProtocol`) — finds the highest-intensity event on the
  highest-load day and, if it clears the conflict threshold, moves it to the
  best-energy day. Fully deterministic; no randomness. With multiple conflicts it moves
  only the single highest — one action per window.
- **The move** — events are positioned absolutely by `(day, time)`, so the reschedule
  animates as a CSS-transform glide (300ms, `cubic-bezier(0.16, 1, 0.3, 1)`). A Silver
  Mist marker fades in **only** on the moved event, **only** after it lands, followed
  by a past-tense confirmation in CLARVUE's voice. Under `prefers-reduced-motion` the
  glide becomes a cross-fade.

### States

A dev-facing toggle (bottom of the screen) switches between every state for demos and
the case study:

- **Dormant** — window closed; quiet countdown, "Your window opens in N days."
- **Active** — window open; run the protocol to see the move.
- **No conflict** — the heavy day carries nothing intense → quiet "Your week already
  fits the window." (no move, no silver).
- **Multi-conflict** — two high-intensity tasks stacked; only the highest moves.
- **Already acted** — re-opening the same day shows the silver marker already present,
  no re-animation.

## Tech

**Live:** https://seuyoungc.github.io/clarvue-prototype/

- **Vite + React** — minimal dependencies (`react`, `react-dom` only).
- **CSS transitions** for all motion — no animation library.
- **Google Fonts** — Space Grotesk (wordmark/labels), Manrope (body/UI),
  Space Mono (data).
- **Design system:** `design.md` and brand context `CLARVUE-context.md` are shared with
  [clarvue-mvp](https://github.com/seuyoungc/clarvue-mvp). Read them before any UI change.
  Tokens live in `src/tokens.js`, mirrored as CSS custom properties in `src/index.css`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173/clarvue-prototype/
npm run build      # production build → dist/
npm run preview    # serve the production build locally
```

## Deploy (GitHub Pages)

```bash
npm run deploy     # builds, then publishes dist/ to the gh-pages branch
```

`vite.config.js` sets `base: '/clarvue-prototype/'` to match the Pages URL.

## Project structure

```
clarvue-prototype/
├─ design.md                  # CLARVUE Design System (shared with clarvue-mvp)
├─ CLARVUE-context.md         # brand context (shared with clarvue-mvp)
├─ index.html                 # Google Fonts + meta
├─ vite.config.js             # base path for GitHub Pages
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx                 # scenario switch + dev toggle
│  ├─ App.css
│  ├─ index.css               # global styles + token CSS variables
│  ├─ tokens.js               # design tokens
│  ├─ assets/                 # logo.svg mark + full lockups
│  ├─ data/
│  │  ├─ week.js              # mock week + deterministic planProtocol() rule
│  │  └─ scenarios.js         # demo scenarios (active, edges, dormant)
│  └─ components/
│     ├─ TopBar.jsx           # logo lockup (logo.svg + wordmark)
│     ├─ DormantScreen.jsx    # window-closed state
│     ├─ ProtocolScreen.jsx   # the week instrument + the move
│     └─ DevBar.jsx           # dev-facing state switcher
└─ public/
   └─ favicon.svg
```

Scope is THE PROTOCOL only — no THE TUNNEL, mood check-in, accounts, or notifications.
