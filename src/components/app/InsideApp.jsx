import { useState } from 'react'
import { MOMENTS } from '../../data/moments.js'
import { PERMISSIONS } from '../../data/app.js'
import PhoneFrame from '../week/PhoneFrame.jsx'
import ReceiptSheet from '../week/ReceiptSheet.jsx'
import ActivityTab from './ActivityTab.jsx'
import WeekTab from './WeekTab.jsx'
import PermissionsTab from './PermissionsTab.jsx'
import '../week/week.css'
import './app.css'

const LOGO = `${import.meta.env.BASE_URL}logo.svg`

const TABS = [
  { id: 'activity', label: 'Activity' },
  { id: 'week', label: 'Week' },
  { id: 'permissions', label: 'Permissions' },
]

// Inside the app: three tabs. The notification is the product; the app is
// the record (Activity), the shaped week (Week) and the limits (Permissions).
export default function InsideApp() {
  const [tab, setTab] = useState('activity')
  const [mode, setMode] = useState('window') // 'window' | 'dormant'
  const [undone, setUndone] = useState(() => new Set())
  const [openId, setOpenId] = useState(null)
  const [perms, setPerms] = useState(PERMISSIONS)

  const theme = mode === 'window' ? 'light' : 'dark'
  const sheetMoment = openId ? MOMENTS.find((m) => m.id === openId) : null

  function closeSheet() {
    const id = openId
    setOpenId(null)
    requestAnimationFrame(() => {
      document.querySelector(`[data-receipt-trigger="${id}"]`)?.focus()
    })
  }

  function switchMode(next) {
    setOpenId(null)
    setMode(next)
  }

  return (
    <div className="wk-page">
      <header className="wk-header">
        <img src={LOGO} alt="" aria-hidden="true" width="28" height="28" />
        <span className="wk-wordmark">CLARVUE</span>
      </header>

      <div className="wk-layout">
        <p className="wk-caption">
          <strong>Inside CLARVUE.</strong> Like a bank app: CLARVUE moves
          things, the app shows what happened and sets the limits. Activity,
          Week, Permissions. No charts, no logs.
        </p>

        <PhoneFrame>
          <div
            className={`ap-app ap-app--${theme}`}
            inert={sheetMoment ? true : undefined}
            aria-hidden={sheetMoment ? true : undefined}
          >
            <div className="ap-scroll" key={`${tab}-${mode}`}>
              {tab === 'activity' && (
                <ActivityTab mode={mode} undone={undone} onOpen={setOpenId} />
              )}
              {tab === 'week' && (
                <WeekTab mode={mode} undone={undone} onOpen={setOpenId} />
              )}
              {tab === 'permissions' && (
                <PermissionsTab perms={perms} setPerms={setPerms} />
              )}
            </div>

            <nav className="ap-tabbar" aria-label="App sections">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`ap-tab${tab === t.id ? ' is-current' : ''}`}
                  aria-current={tab === t.id ? 'page' : undefined}
                  onClick={() => setTab(t.id)}
                >
                  <TabIcon id={t.id} />
                  <span>{t.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {sheetMoment && (
            <ReceiptSheet
              key={sheetMoment.id}
              moment={sheetMoment}
              undone={undone}
              onUndo={(key) => setUndone((prev) => new Set(prev).add(key))}
              onClose={closeSheet}
              onJump={() => {}}
              theme={theme}
              canUndo={mode === 'window'}
            />
          )}
        </PhoneFrame>

        <div className="wk-controls">
          <div className="ap-mode" role="group" aria-label="Preview state">
            {[
              ['window', 'Window open'],
              ['dormant', 'Dormant'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`ap-mode-btn${mode === id ? ' is-on' : ''}`}
                aria-pressed={mode === id}
                onClick={() => switchMode(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="wk-restart-slot">
            <a className="wk-restart" href="#/">
              ← A week of notifications
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

function TabIcon({ id }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }
  if (id === 'activity')
    return (
      <svg {...common}>
        <path d="M4 6h16M4 12h16M4 18h10" />
      </svg>
    )
  if (id === 'week')
    return (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M4 10h16M9 3v4M15 3v4" />
      </svg>
    )
  return (
    <svg {...common}>
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  )
}
