import { useEffect, useState } from 'react'
import WeekOfClarvue from './components/week/WeekOfClarvue.jsx'
import InsideApp from './components/app/InsideApp.jsx'

// Two pages, hash-routed so they work on GitHub Pages without rewrites:
//   #/     — "A Week of CLARVUE": notification-first walkthrough (v2)
//   #/app  — Inside the app: Activity · Week · Permissions
// v1 (ProtocolScreen, DormantScreen, DevBar, TopBar, scenarios.js) stays in
// the repo, unused, so it can still be screenshotted for the case study.
const read = () => (window.location.hash === '#/app' ? 'app' : 'week')

export default function App() {
  const [page, setPage] = useState(read)

  useEffect(() => {
    const on = () => {
      setPage(read())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  useEffect(() => {
    document.title =
      page === 'app' ? 'CLARVUE — Inside the app' : 'CLARVUE — A week of CLARVUE'
  }, [page])

  return page === 'app' ? <InsideApp /> : <WeekOfClarvue />
}
