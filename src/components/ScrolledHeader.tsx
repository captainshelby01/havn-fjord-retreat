import { useEffect, useState } from 'react'
import { primaryNavigation } from '../data/navigation'
import { useEnquiry } from '../context/EnquiryContext'
import { useScrollProgress } from '../hooks/useScrollProgress'

export function ScrolledHeader() {
  const [visible, setVisible] = useState(false)
  const [activeHref, setActiveHref] = useState<string>('')
  const { openEnquiry, setMenuOpen } = useEnquiry()
  const progress = useScrollProgress()

  useEffect(() => {
    const hero = document.getElementById('main')
    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const sections = primaryNavigation
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting)
        if (visibleEntry?.target.id) {
          setActiveHref(`#${visibleEntry.target.id}`)
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`scrolled-header${visible ? ' is-visible' : ''}`} aria-hidden={!visible}>
      <div className="scrolled-header__inner">
        <a className="scrolled-header__brand" href="#main" tabIndex={visible ? 0 : -1}>
          HAVN
        </a>
        <nav className="scrolled-header__nav" aria-label="Quick navigation">
          {primaryNavigation.map((item) => (
            <a
              href={item.href}
              key={item.label}
              tabIndex={visible ? 0 : -1}
              aria-current={activeHref === item.href ? 'location' : undefined}
              className={activeHref === item.href ? 'is-active' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="scrolled-header__actions">
          <button
            className="header-link header-link--book"
            type="button"
            onClick={openEnquiry}
            tabIndex={visible ? 0 : -1}
          >
            Enquire <span aria-hidden="true">→</span>
          </button>
          <button
            className="scrolled-header__menu"
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            tabIndex={visible ? 0 : -1}
          >
            Menu
          </button>
        </div>
      </div>
      <div
        className="scrolled-header__progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
    </div>
  )
}
