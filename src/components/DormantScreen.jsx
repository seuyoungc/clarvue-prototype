import './DormantScreen.css'

// Dormant: the window is closed. Deep Cipher Green, quiet, precise.
// Copy per design.md §9: "WINDOW OPENS IN / N DAYS" · "CLARVUE is monitoring."
export default function DormantScreen({ daysUntil = 5 }) {
  return (
    <section className="dormant">
      <span className="dormant-kicker">WINDOW OPENS IN</span>
      <div className="dormant-count">
        <span className="dormant-n">{daysUntil}</span>
        <span className="dormant-unit">DAYS</span>
      </div>
      <p className="dormant-line">CLARVUE is monitoring.</p>
    </section>
  )
}
