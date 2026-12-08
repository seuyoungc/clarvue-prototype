import {
  ACTIVITY,
  DAYS_UNTIL_NEXT,
  WINDOW_DAY,
  WINDOW_LENGTH,
} from '../../data/app.js'

// Activity (home): everything CLARVUE did, newest first. One status line on top.
export default function ActivityTab({ mode, undone, onOpen }) {
  const dormant = mode === 'dormant'

  return (
    <>
      <h1 className="ap-title">Activity</h1>
      <p className="ap-status">
        {dormant ? (
          <>
            Quiet. Window opens in <span className="ap-mono">{DAYS_UNTIL_NEXT}</span>{' '}
            days.
          </>
        ) : (
          <>
            <span className="ap-mono">
              DAY {WINDOW_DAY} OF {WINDOW_LENGTH}
            </span>{' '}
            · 2 actions this week
            {undone.size > 0 && `, ${undone.size} undone`}
          </>
        )}
      </p>

      <h2 className="ap-section">
        {dormant ? 'LAST WINDOW · JUN 15–21' : 'THIS WINDOW'}
      </h2>
      <ul className="ap-list">
        {ACTIVITY.map((a) => {
          const off = undone.has(a.undoKey)
          return (
            <li key={a.momentId}>
              <button
                type="button"
                className={`ap-item${off ? '' : ' is-acted'}`}
                data-receipt-trigger={a.momentId}
                onClick={() => onOpen(a.momentId)}
              >
                <span className="ap-item-meta">
                  <span className="wk-feature-label">{a.feature}</span>
                  <span className="ap-stamp">{a.stamp}</span>
                  {off && <span className="wk-tag-undone">UNDONE</span>}
                </span>
                <span className="ap-item-title">{a.title}</span>
                <span className="ap-item-detail">{a.detail}</span>
              </button>
            </li>
          )
        })}
      </ul>

      <p className="ap-foot">
        {dormant
          ? 'CLARVUE is monitoring. New actions appear here when your window opens.'
          : 'Tap an action for the reason and Undo.'}
      </p>
    </>
  )
}
