const LOGO = `${import.meta.env.BASE_URL}logo.svg`

// One CLARVUE notification. The whole card is the tap target.
// Silver left accent only when it reports something CLARVUE did (R5);
// an undone action loses the silver and gains an UNDONE tag.
export default function NotificationCard({ moment, undone, index = 0, onOpen }) {
  const title = moment.title(undone)
  const acted = moment.acted(undone)
  const wasUndone = Boolean(moment.undoKey && undone.has(moment.undoKey))
  const label = `CLARVUE · ${moment.feature}`

  return (
    <button
      type="button"
      className={`wk-note${acted ? ' is-acted' : ''}`}
      style={{ animationDelay: `${index * 80}ms` }}
      onClick={onOpen}
      data-moment-card={moment.id}
      aria-label={`${label}. ${title}${wasUndone ? ' Undone.' : ''} Open receipt.`}
    >
      <span className="wk-note-head">
        <img src={LOGO} alt="" aria-hidden="true" width="20" height="20" />
        <span className="wk-note-label">{label}</span>
        {wasUndone && <span className="wk-tag-undone">UNDONE</span>}
        <span className="wk-note-when">now</span>
      </span>
      <span className="wk-note-title">{title}</span>
      <span className="wk-note-body">{moment.body}</span>
    </button>
  )
}
