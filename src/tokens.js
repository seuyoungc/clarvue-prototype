// CLARVUE — THE PROTOCOL · Design Tokens
// Single source of truth for this iteration. Mirrored as CSS custom
// properties in src/index.css (keep the two in sync).
//
// Follows design.md (CLARVUE Design System) and CLARVUE-context.md, shared
// with the clarvue-mvp repo. Silver Mist appears only where CLARVUE acted.

// ── Color ────────────────────────────────────────────────────────────────
// Narrative rule: silver/chrome appears ONLY when CLARVUE has acted.
// Cipher Green is the dormant anchor; the Signal palette wakes on activation.
export const color = {
  cipherGreen:  '#0A140A', // dormant background, deep anchor
  forestSignal: '#1A2E1A', // brand dominant, text on light, logo fill start
  signalGreen:  '#3D7A3D', // active states, controls, THE PROTOCOL run control
  silverMist:   '#C8D4C0', // ACTED MARKER ONLY — the pivot moment
  chromeWhite:  '#E8EDE4', // light/active surfaces, cards
  malachite:    '#2D5C2D', // gradient mid-point, depth, logo fill end
  sageCircuit:  '#6B9B6B', // secondary elements, progress, muted signal dots
  mintChrome:   '#B8D4B8', // light accents
  graphite:     '#2A2A2A', // body text on light
  bgSurface:    '#0F1A0F', // cards — 1st lift
  bgElevated:   '#152015', // nested / secondary — 2nd lift
  textDim:      '#3A4A3A', // timestamps, ghost labels

  // Functional tokens for the dark dormant shell
  textOnDark:      '#E8EDE4', // primary text on Cipher Green
  textMutedOnDark: '#6B9B6B', // secondary/labels on Cipher Green
  textFaintOnDark: 'rgba(232, 237, 228, 0.42)', // captions, dormant hints
  hairlineOnDark:  'rgba(200, 212, 192, 0.10)',  // low-contrast dividers
}

export const gradient = {
  // "The Signal" — window activation
  signal: `linear-gradient(135deg, ${color.forestSignal} 0%, ${color.signalGreen} 55%, ${color.silverMist} 100%)`,
  // "The Edge" — light surfaces
  surface: `linear-gradient(90deg, ${color.sageCircuit} 0%, ${color.chromeWhite} 100%)`,
  // "Night Protocol" — dark mode / dormant depth
  nightProtocol: `linear-gradient(180deg, ${color.cipherGreen} 0%, ${color.forestSignal} 100%)`,
}

// ── Typography ───────────────────────────────────────────────────────────
export const font = {
  display: "'Space Grotesk', system-ui, sans-serif", // brand, feature labels
  body:    "'Manrope', system-ui, sans-serif",        // body / UI
  mono:    "'Space Mono', 'SFMono-Regular', monospace", // day count, times, dates
}

// role → { font, size(px), weight, tracking(em), transform }
export const type = {
  brand:        { font: font.display, size: 18, weight: 700, tracking: -0.02, transform: 'uppercase' }, // CLARVUE wordmark
  display:      { font: font.display, size: 36, weight: 700, tracking: 0.06 },
  h1:           { font: font.display, size: 26, weight: 600, tracking: 0.06 },
  h2:           { font: font.body,    size: 20, weight: 600, tracking: 0 },
  body:         { font: font.body,    size: 16, weight: 400, tracking: 0 },
  data:         { font: font.mono,    size: 14, weight: 400, tracking: 0 },   // numbers, day counts, timestamps
  caption:      { font: font.body,    size: 12, weight: 400, tracking: 0 },
  featureLabel: { font: font.display, size: 11, weight: 600, tracking: 0.15, transform: 'uppercase' }, // THE PROTOCOL
}

// ── Spacing — 8px base grid ──────────────────────────────────────────────
export const space = {
  base: 8,
  xs:  4,   // half-step
  sm:  8,
  md:  16,
  lg:  24,
  xl:  32,
  xxl: 48,
  xxxl: 64,
}

// ── Radius ───────────────────────────────────────────────────────────────
export const radius = {
  button: 12, // primary CTA
  card:   12,
  inner:  8,  // secondary buttons, nested elements
  input:  10,
  chip:   4,  // AI intelligence chips
}

// ── Motion ───────────────────────────────────────────────────────────────
// Sharp ease-out. The task glides; the silver marker lands.
export const motion = {
  easing:   'cubic-bezier(0.16, 1, 0.3, 1)',
  fast:     '250ms',
  base:     '300ms',
  slow:     '350ms',
  windowActivation: '600ms', // window activation gradient fade-in
}

export default { color, gradient, font, type, space, radius, motion }
