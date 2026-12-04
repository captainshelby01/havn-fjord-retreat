import { useEffect, useState } from 'react'
import type { Scene } from '../data/scenes'

type Props = {
  current: Scene
  onHome: () => void
  onHouse: () => void
  onBooking: () => void
}

export function SiteHeader({ current, onHome, onHouse, onBooking }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeAnd = (action: () => void) => () => {
    setMenuOpen(false)
    action()
  }

  return (
    <header className="site-header">
      <nav className="site-header__inner" aria-label="Primary navigation">
        <div className="site-header__left">
          <button
            className={`pill pill--filled${current.id === 'exterior' ? ' is-current' : ''}`}
            type="button"
            onClick={onHome}
            aria-current={current.id === 'exterior' ? 'page' : undefined}
          >
            Home
          </button>
          <button className="pill pill--outline" type="button" onClick={onHouse}>
            The House
          </button>
        </div>

        <a className="brand" href="#main" aria-label="HAVN, fjord retreat, Norway">
          <svg className="brand__mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M3 11 12 4l9 7v9H3z" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <path d="M9 20v-6h6v6" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <span className="brand__name">HAVN</span>
          <span className="brand__descriptor">Fjord retreat · Norway</span>
        </a>

        <div className="site-header__right">
          <a className="header-link" href="mailto:stay@havn-retreat.no">
            Contact
          </a>
          <button className="header-link header-link--book" type="button" onClick={onBooking}>
            Book a Stay <span aria-hidden="true">→</span>
          </button>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <button
            className="mobile-menu__close"
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            ×
          </button>
          <nav aria-label="Mobile navigation">
            <button type="button" onClick={closeAnd(onHome)}>
              Home
            </button>
            <button type="button" onClick={closeAnd(onHouse)}>
              The House
            </button>
            <button type="button" onClick={closeAnd(() => onBooking())}>
              Your Stay
            </button>
            <a href="mailto:stay@havn-retreat.no" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </nav>
          <p className="mobile-menu__foot">Sognefjord, Norway · Year-round</p>
        </div>
      )}

      <button className="mobile-book" type="button" onClick={onBooking}>
        Book a Stay <span aria-hidden="true">→</span>
      </button>
    </header>
  )
}
