import NotificationCard from './NotificationCard.jsx'

// Time + date, then the notification for the current moment only.
// Surface follows R6: dormant = Cipher Green, window = Chrome White,
// closing = Chrome White fading back to Cipher Green.
export default function LockScreen({ moment, undone, onOpen, inert }) {
  return (
    <div
      className={`wk-lock wk-lock--${moment.phase}`}
      inert={inert ? true : undefined}
      aria-hidden={inert ? true : undefined}
    >
      {/* key → each moment cross-fades in fresh */}
      <div className="wk-lock-clock" key={`clock-${moment.id}`}>
        <div className="wk-lock-time">
          {moment.time}
          <span className="wk-lock-meridiem">{moment.meridiem}</span>
        </div>
        <div className="wk-lock-date">{moment.date}</div>
      </div>

      {/* Persistent live region so each new moment's notification is announced. */}
      <div className="wk-lock-stack" aria-live="polite">
        <div className="wk-lock-cards" key={`cards-${moment.id}`}>
          <NotificationCard
            moment={moment}
            undone={undone}
            index={0}
            onOpen={() => onOpen(moment.id)}
          />
        </div>
      </div>
    </div>
  )
}
