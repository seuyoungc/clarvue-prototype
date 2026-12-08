// Generic phone frame in CLARVUE's own visual language (R8): no notch, no
// system status bar, nothing copied from a real device. On narrow screens the
// frame disappears and the screen fills the viewport (see week.css).
export default function PhoneFrame({ children }) {
  return (
    <div className="wk-phone">
      <div className="wk-screen">{children}</div>
    </div>
  )
}
