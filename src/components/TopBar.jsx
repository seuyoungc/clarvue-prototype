import logo from '../assets/logo.svg'

// Logo lockup (design.md §5.9): logo.svg mark as <img> + styled wordmark text.
// Dormant dims the lockup to 30% opacity; active is full strength.
export default function TopBar({ state = 'dormant' }) {
  const dim = state === 'dormant'
  return (
    <header className="cv-topbar">
      <div className={`cv-lockup${dim ? ' is-dim' : ''}`}>
        <img src={logo} alt="" aria-hidden="true" width="28" height="28" />
        <span className="cv-wordmark">CLARVUE</span>
      </div>
    </header>
  )
}
