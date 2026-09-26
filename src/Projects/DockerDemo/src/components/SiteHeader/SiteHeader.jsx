import './SiteHeader.css'

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6h16v2H4V6Zm0 5h16v2H4v-2Zm0 5h16v2H4v-2Z" />
    </svg>
  )
}

function SiteHeader() {
  return (
    <header className="site-header">
      <button type="button" className="menu-button" aria-label="Open menu">
        <MenuIcon />
      </button>
      <div className="site-brand">
        <span className="play-logo" aria-hidden="true">
          <span />
        </span>
        <span>Docker Demo</span>
      </div>
    </header>
  )
}

export default SiteHeader
