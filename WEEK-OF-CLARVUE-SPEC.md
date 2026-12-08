# CLARVUE — "A Week of CLARVUE" · Prototype Build Spec

> Hand this file to Claude Code from inside the `clarvue-protocol` folder.
> Goal: replace the current single-screen "RUN PROTOCOL" demo with a playable, notification-first
> prototype that a portfolio reader can click through in about 30 seconds.

---

## 0. Instructions for Claude Code

1. Read this whole file, then read `src/tokens.js`, `src/index.css`, `src/data/week.js`, and `src/components/ProtocolScreen.jsx` before writing code.
2. **Do not delete or rewrite the v1 files** (`ProtocolScreen.*`, `DevBar.*`, `DormantScreen.*`, `QuadrantMark.jsx`, `scenarios.js`). Leave them in place, unused, so v1 can still be screenshotted for the case study. Build v2 as new files.
3. Stack stays the same: React + Vite, plain CSS with the existing custom properties. No new dependencies unless truly needed. **No API calls, no OAuth, no real health data.** Everything is seeded mock data.
4. Work in this order and stop after each step so the result can be reviewed: **(a)** data + copy files → **(b)** phone frame + lock screen + day stepper → **(c)** receipt sheet + glide + Undo → **(d)** polish, accessibility, reduced motion → **(e)** run `npm run build` and fix any errors.
5. Do not deploy. GitHub and Vercel steps are done by Seuyoung herself.

---

## 1. Why this iteration exists (context, keep it in mind for every decision)

Round 1 Maze testing on the MVP briefing screen (unmoderated, ~7–9 participants from r/PMDD, r/PMS, r/Periods):

- **~71%** read the briefing screen as a *suggestion*; only **~14%** read it as work already done for them.
- **~72%** put CLARVUE in the wellness/tracker category.
- One participant couldn't see how the day banner related to the meal card. **Cause and effect were not bound.**
- The v1 Protocol prototype then required the user to press **RUN PROTOCOL**, which makes *her* the actor, repeating the same failure.

**Conclusion carried into v2:** agency can't come from copy. The product's format must make it obvious CLARVUE already acted.
So in v2 the app is secondary. CLARVUE lives in **notifications** that report actions already taken, using wearable / health data
(mock) as the *evidence* for each action. The app is a small "receipt" view: what changed, why, and **Undo**.

Research links (from the Reddit analysis, `research/outputs/design_implications.md`):
- #1 Answer "what do I do," not "what phase am I in" → no phase labels as the headline.
- #2 Cognition is the target, not mood → the reader does nothing; work is done on open.
- #5 Calendar blocking is existing DIY behavior → CLARVUE automates it.
- #7 The dead zone is a safety gap → CLARVUE speaks before the window opens, unprompted.

---

## 2. Non-negotiable rules

| # | Rule | Why |
|---|---|---|
| R1 | **Every notification reports an action already taken (past tense) or a state that results from one. Never a forecast, warning, or suggestion.** | Directly answers the ~71% "suggestion" finding. |
| R2 | **There is no "Run," "Accept," "Apply," or "Try" button anywhere.** The only action control is **Undo**. | Default is done; her control is to reverse it. Suggestion = accept/decline. Agent = done/undo. |
| R3 | **Reason sits on the moved item itself**, in the receipt sheet, directly under what changed. | Binds cause and effect (the participant comment). |
| R4 | **Health data is evidence, never a dashboard.** No charts, no graphs, no trend lines. Max 3 signal rows per receipt, as plain readouts. | Showing data is what made it read as a tracker (~72%). |
| R5 | **Silver Mist `#C8D4C0` appears only on things CLARVUE did**: the notification's left accent, the moved block's marker, the "acted" dot. Undo removes the silver from that item. | Existing brand rule: silver = CLARVUE acted. |
| R6 | **State color logic (authoritative, often inverted by mistake):** dormant / before the window = dark **Cipher Green `#0A140A`** surfaces. Active window = light **Chrome White `#E8EDE4`** surfaces. | Brand decision. Note `index.css` currently says dark is the only mode; v2 overrides this. |
| R7 | The reader controls **time** (which moment of the week she is viewing). CLARVUE controls **decisions**. The reader never moves an event herself. | Keeps the agent premise intact while still being playable. |
| R8 | Generic phone frame and generic notification styling in CLARVUE's own visual language. **Do not replicate iOS/Android system UI, Apple Health branding, or any real company's logo or UI.** Mentioning "Apple Health" or "your wearable" as a data source in text is fine. | Avoid imitating real products. |

---

## 3. The experience

### Layout
- **Desktop:** centered phone frame (~390 × 844 logical px, scaled to fit viewport height with margin). Left or above it, a short caption block. Below it, the **day stepper**.
- **Mobile (< 600px wide):** no phone frame; the lock screen fills the viewport, stepper pinned to the bottom.
- Top-left of the page (outside the phone): Eye Mark + CLARVUE wordmark.

### Caption (outside the phone, small, Manrope)
> **A week of CLARVUE.** Step through one luteal week. Tap any notification to see what CLARVUE did and why.

That is the only explanatory copy. No onboarding modal, no tour.

### Day stepper
- Six chips in a row: `SUN · MON · TUE · WED · FRI · SUN` (Space Mono, uppercase). Current chip highlighted.
- Prev / Next arrow buttons on either side. Left/right arrow keys also work.
- A thin progress line under the chips. Chips before the window opens (first SUN) use dormant styling; window days use active styling; the last SUN shows the window closing.
- Changing the moment cross-fades the lock screen (250ms). Notifications for the new moment slide in from the top, staggered 80ms.

### Lock screen (inside the phone)
- Large time and date at the top (Space Mono for the time, Manrope for the date).
- Below: stacked notification cards for **that moment only** (1 card per moment; the first moment has 1 summary card).
- Background follows R6: dormant moment = Cipher Green; window moments = Chrome White; final moment transitions from Chrome White back toward Cipher Green (window closed).

### Notification card anatomy
```
┌──────────────────────────────────────────┐
│▌[Eye Mark 20px]  CLARVUE · THE PROTOCOL   now │   ← feature label: Space Grotesk 11px, +0.15em, uppercase
│▌ Wednesday's HIIT moved to Friday 6:30p.      │   ← title: Manrope 600, 15px
│▌ Recovery peaks then.                         │   ← body: Manrope 400, 14px
└──────────────────────────────────────────┘
 ▌ = 3px Silver Mist left accent (only when the card reports an action; removed if undone)
```
- Radius 12px. Tap target is the whole card. Focus ring visible.
- If the action was undone, the card shows a small `UNDONE` tag (Space Mono, 10px, Sage Circuit) and loses the silver accent.

### Receipt sheet (opens when a notification is tapped)
Bottom sheet that rises over the lock screen (300ms, `cubic-bezier(0.16, 1, 0.3, 1)`), dim scrim behind. Close via ✕, scrim tap, swipe down, or Esc.

Sections, top to bottom:
1. **Feature label** (THE PROTOCOL / THE TUNNEL / WINDOW) + timestamp in Space Mono.
2. **What changed** — headline sentence (same as notification title).
3. **The move** (Protocol moments only): a compact **portrait agenda** of the affected days (vertical stack, one row per day, events as blocks). On sheet open, the moved block is shown at its *original* day for 400ms, then **glides** to its new day (300ms, same easing), then the silver marker fades in (200ms) after it lands. This is the "visible action." Under `prefers-reduced-motion`, cross-fade instead of glide.
4. **Why** — 2–3 signal rows, each: label (Manrope 13px, muted) + value (Space Mono 14px). Then one plain sentence linking signal to action. Source line: `Source: your wearable · last 3 nights` (Manrope 12px, faint).
5. **Undo** — secondary text button, bottom of sheet, left-aligned. Not a big green CTA.

### Undo behavior
- Tapping Undo plays the glide **in reverse** (block returns to original day), removes the silver marker, and replaces the Undo button with the line: `Undone. CLARVUE won't move this event again this window.` (Manrope 14px).
- State persists across stepping through the week (in React state only; no localStorage needed).
- Downstream moments react to undo (see §4: Friday and the final Sunday notifications change copy if the HIIT move was undone).
- No "Redo." Keep it simple.

---

## 4. The six moments (data + exact copy)

Put this in `src/data/moments.js`. Times in Space Mono. All copy below is final unless it breaks layout.

### M1 · SUN 9:02 PM — before the window (dormant, Cipher Green)
- **Label:** `CLARVUE · WINDOW`
- **Title:** `Your window opens Tuesday. 2 changes made to your week.`
- **Body:** `Tap to see what moved.`
- **Receipt:** headline `2 changes, made ahead of your window.` Then a list of the two actions as rows, each tappable to jump to its moment:
  - `Wednesday's HIIT → Friday 6:30p` (THE PROTOCOL)
  - `Tuesday–Thursday dinners decided` (THE TUNNEL)
- **Why rows:** `Temperature shift` · `+0.3°C, 3 nights` / `Resting heart rate` · `+6 bpm vs. baseline` / `Cycle history` · `window opens day 22`
- **Why sentence:** `These signals put your window two days out. Changes were made before it starts.`
- Silver: yes. Undo: none on this summary (undo lives on each action).

### M2 · MON 7:00 AM — THE PROTOCOL acts (active, Chrome White)
- **Label:** `CLARVUE · THE PROTOCOL`
- **Title:** `Wednesday's HIIT moved to Friday 6:30p.`
- **Body:** `Recovery peaks then.`
- **Receipt "move":** portrait agenda MON–FRI using `src/data/week.js` events. HIIT glides WED 6:30p → FRI 6:30p.
- **Why rows:** `Wednesday load` · `88 / 100 — heaviest this week` / `HRV` · `−18% vs. baseline` / `Friday recovery` · `92 / 100 — highest this week`
- **Why sentence:** `High intensity on your heaviest day costs more recovery. Friday absorbs it.`
- **Undo:** yes (this is the key undo).

### M3 · TUE 11:45 AM — THE TUNNEL acts (active)
- **Label:** `CLARVUE · THE TUNNEL`
- **Title:** `Tonight's dinner is decided: miso salmon bowl. 12 min.`
- **Body:** `Ingredients were added to Sunday's list.`
- **Receipt:** no agenda; instead a single meal card (name, prep time, 3 macro readouts in Space Mono: `P 38g · Mg 120mg · Fiber 9g`).
- **Why rows:** `Sleep` · `6h 12m — 48 min under your average` / `Decision load today` · `3 meetings after 2p`
- **Why sentence:** `Decisions cost more on short sleep. This one is already made.`
- **Undo:** yes → `Undone. Tonight is open.`

### M4 · WED 7:30 AM — the heavy day (active)
- **Label:** `CLARVUE · THE PROTOCOL`
- **Title (default):** `Today is your heaviest day. Nothing high-intensity is left on it.`
- **Title (if M2 undone):** `Today is your heaviest day. HIIT stays at 6:30p, as you chose.`
- **Body:** `Lightest load: after 3p.`
- **Receipt:** portrait agenda for WED only, showing the gap where HIIT used to be with a faint dashed outline and Space Mono caption `moved Mon 7:00a`. (If undone, HIIT is in place, no silver.)
- **Why rows:** `Luteal load` · `88 / 100` / `Energy` · `20 / 100`
- **Undo:** none here (undo lives on M2). Silver only if M2 not undone.

### M5 · FRI 6:00 PM — the payoff (active)
- **Label:** `CLARVUE · THE PROTOCOL`
- **Title (default):** `HIIT at 6:30p — moved here Monday. Recovery is at its weekly high.`
- **Title (if M2 undone):** `Recovery is at its weekly high today.`
- **Body:** `92 / 100.`
- **Receipt:** FRI agenda with HIIT block + silver marker (or without HIIT if undone).
- **Why rows:** `Recovery` · `92 / 100` / `Resting heart rate` · `back to baseline`
- **Undo:** none.

### M6 · SUN 8:00 PM — window closes (Chrome White fading to Cipher Green)
- **Label:** `CLARVUE · WINDOW`
- **Title:** `Window closed. 2 actions taken, {undone} undone.` — the week has exactly 2 actions, matching M1's "2 changes": the HIIT move (M2) and the dinners decision (M3). `{undone}` = how many of M2/M3 the reader undid (default `0`).
- **Body:** `CLARVUE is quiet until your next window.`
- **Receipt:** simple summary list of the week's actions with status (`kept` / `undone`) in Space Mono. No celebration, no streaks, no score.
- After this moment the stepper's next button is disabled; a small `Restart week` text link appears below the stepper (resets all state to M1).

---

## 5. Visual system (use existing tokens)

- **Type:** Space Grotesk (labels, wordmark, display), Manrope (all body/UI), Space Mono (times, dates, numbers, data readouts only). Load from Google Fonts if not already loaded.
- **Color:** use the existing CSS custom properties in `src/index.css`. Add light-surface tokens:
  - `--surface-active: #E8EDE4` (Chrome White), `--text-on-light: #1A2E1A` (Forest Signal), `--text-muted-on-light: #2D5C2D` at 70% opacity, `--hairline-on-light: rgba(26,46,26,0.10)`.
  - Notification cards: on dark lock screen → card `#1A2E1A`, text Chrome White; on light lock screen → card white at 70% over Chrome White, text Forest Signal.
- **Logo:** use the **Eye Mark** from `../Brand Assets/SVG/logo.svg` — copy it into `public/logo.svg` (do not edit the original). Also copy `full-logo-dark.svg` / `full-logo-light.svg` into `public/` for the page header. **Do not use `QuadrantMark.jsx`** — that logo is retired.
- **Radius:** card 12px, button 8px, sheet top corners 20px, phone frame 44px.
- **Motion:** easing `cubic-bezier(0.16, 1, 0.3, 1)`; 250–350ms. Nothing bounces. Respect `prefers-reduced-motion`.
- **Never:** pink, blush, purple; emoji; exclamation marks; "listen to your body," "you've got this," "be gentle with yourself," "track your symptoms."

---

## 6. File plan

```
src/
  App.jsx                    → render <WeekOfClarvue /> (v1 components stay in repo, unused)
  data/
    week.js                  → reuse DAYS / SEED_EVENTS / planProtocol as-is
    moments.js               → NEW: the six moments, copy, signal rows, which actions are undoable
  components/week/           → NEW folder for v2
    WeekOfClarvue.jsx        → page shell: header, caption, phone frame, stepper, state (moment index, undone set, open sheet)
    PhoneFrame.jsx
    LockScreen.jsx           → time/date + notifications for current moment; dark/light per R6
    NotificationCard.jsx
    ReceiptSheet.jsx         → sections per §3, focus-trapped
    AgendaMini.jsx           → portrait agenda with glide (reuse v1's transform approach)
    DayStepper.jsx
    week.css                 → v2 styles, using existing custom properties
```

State lives in `WeekOfClarvue.jsx`: `momentIndex`, `undone: Set<'m2' | 'm3'>`, `openSheet: momentId | null`. Copy variants (M4, M5, M6) are derived from `undone`.

---

## 7. Accessibility

- Notifications are buttons with accessible names (feature label + title).
- Lock screen container is an `aria-live="polite"` region so a new moment's notification is announced.
- Receipt sheet: `role="dialog"`, `aria-modal`, focus moves into it on open and returns to the card on close; Esc closes.
- All interactive targets ≥ 44 × 44 px. Text contrast ≥ 4.5:1 on both dark and light surfaces (check Sage Circuit and Silver Mist on Chrome White; use Forest Signal for text there).
- Silver is never the only signal of "acted": pair it with the receipt's past-tense copy and the `UNDONE` tag when reversed.

---

## 8. Acceptance checklist (Claude Code: verify each before reporting done)

- [ ] Loads straight into M1. No button needs pressing for CLARVUE to have acted.
- [ ] No "Run / Accept / Apply / Try" control exists anywhere. Undo is the only action control.
- [ ] Every notification title is past tense or a resulting state. Zero forecasts or suggestions.
- [ ] Opening M2's receipt shows HIIT starting on Wednesday and gliding to Friday, then the silver marker.
- [ ] Undo on M2 reverses the glide, removes silver, and changes M4, M5 and M6 copy.
- [ ] M1 is dark (Cipher Green); M2–M5 are light (Chrome White); M6 transitions back to dark.
- [ ] Silver appears only on acted items and disappears when they're undone.
- [ ] No charts or graphs anywhere. Max 3 signal rows per receipt.
- [ ] Eye Mark logo is used; Focused Quadrant is not.
- [ ] Works at 375px wide and on desktop; arrow keys step through the week; reduced motion respected.
- [ ] `npm run build` succeeds with no errors.
- [ ] **Self-check, the 5-second read:** looking at M2's lock screen cold, would someone say "CLARVUE moved my workout" rather than "CLARVUE suggests moving my workout"? If not, fix the copy or the visual before finishing.

---

## 9. Out of scope

Real health data, Apple Health / wearable APIs, OAuth, Google Calendar, accounts, push notifications, backend, localStorage, the imaginary launch assets (app icon, App Store page, socials), and deployment. Those are separate tasks.
