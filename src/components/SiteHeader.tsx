import { useEffect, useRef } from 'react'
import { useEnquiry } from '../context/EnquiryContext'
import { setBackgroundInert } from '../lib/a11y'
import { primaryNavigation } from '../data/navigation'

export function SiteHeader() {
  const { openEnquiry, menuOpen, setMenuOpen } = useEnquiry()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const restoreFocusRef = useRef(true)

  const openMenu = () => {
    restoreFocusRef.current = true
    setMenuOpen(true)
  }

  const closeMenu = (restoreFocus = true) => {
    restoreFocusRef.current = restoreFocus
    setMenuOpen(false)
  }

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setBackgroundInert(true, false)
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu()
        return
      }

      if (event.key !== 'Tab') return
      const focusable = menuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      setBackgroundInert(false, false)
      document.removeEventListener('keydown', onKeyDown)
      if (restoreFocusRef.current) toggleRef.current?.focus()
    }
  }, [menuOpen])

  return (
    <header className="site-header">
      <nav className="site-header__inner" aria-label="Primary navigation">
        <a className="brand" href="#main" aria-label="HAVN, fjord retreat, Norway">
          <svg className="brand__mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M3 11 12 4l9 7v9H3z" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <path d="M9 20v-6h6v6" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <span className="brand__name">HAVN</span>
          <span className="brand__descriptor">Fjord retreat · Norway</span>
        </a>

        <div className="site-header__right">
          <button className="header-link header-link--book" type="button" onClick={openEnquiry}>
            Enquire <span aria-hidden="true">→</span>
          </button>
          <button
            ref={toggleRef}
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => (menuOpen ? closeMenu() : openMenu())}
          >
            <span className="menu-toggle__label">{menuOpen ? 'Close' : 'Menu'}</span>
            <span className="menu-toggle__bars" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          className="mobile-menu"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          ref={menuRef}
        >
          <button
            ref={closeRef}
            className="mobile-menu__close"
            type="button"
            aria-label="Close menu"
            onClick={() => closeMenu()}
          >
            ×
          </button>
          <nav aria-label="Site sections">
            {primaryNavigation.map((item) => (
              <a href={item.href} key={item.label} onClick={() => closeMenu(false)}>
                {item.label}
              </a>
            ))}
          </nav>
          <p className="mobile-menu__foot">Sognefjord, Norway · Year-round</p>
        </div>
      )}
    </header>
  )
}
