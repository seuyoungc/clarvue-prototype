// RETIRED — v1 only. The Focused Quadrant was replaced by the Eye Mark
// (public/logo.svg). Kept in the repo so v1 can still be screenshotted.
//
// A filled quarter-circle (right angle at bottom-left, curved edge sweeping
// top→right) = the 7-day luteal window (7/28 = ¼ of the cycle). Scattered
// muted silver-green dots build toward one bright signal point at center.

const uid = Math.random().toString(36).slice(2, 8)

export default function QuadrantMark({ size = 28, state = 'dormant', title = 'CLARVUE' }) {
  const active = state === 'active'
  const fillId = `cv-quad-fill-${uid}`
  const glowId = `cv-quad-glow-${uid}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1A2E1A" />
          <stop offset="1" stopColor="#2D5C2D" />
        </linearGradient>
        <radialGradient id={glowId} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#EAF2E6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#C8D4C0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M4 36 L4 4 A32 32 0 0 1 36 36 Z" fill={`url(#${fillId})`} />
      <g fill="#6B9B6B" opacity={active ? 0.85 : 0.32}>
        <circle cx="10" cy="30" r="1.1" />
        <circle cx="22" cy="30.5" r="0.8" />
        <circle cx="9.5" cy="21" r="0.9" />
        <circle cx="20" cy="15" r="1" />
        <circle cx="26" cy="24" r="0.75" />
      </g>
      <g fill="#B8D4B8" opacity={active ? 0.7 : 0.22}>
        <circle cx="14" cy="26" r="0.7" />
        <circle cx="24" cy="19" r="0.65" />
      </g>
      {active && <circle cx="15" cy="24" r="7" fill={`url(#${glowId})`} />}
      <circle cx="15" cy="24" r={active ? 2.4 : 2} fill="#F2F7EF" opacity={active ? 1 : 0.5} />
    </svg>
  )
}
