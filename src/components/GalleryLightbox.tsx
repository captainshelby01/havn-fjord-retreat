import { useEffect, useRef, useState, type MouseEvent, type TouchEvent } from 'react'
import type { GalleryItem } from '../data/gallery'
import { setBackgroundInert } from '../lib/a11y'
import { ImageTile } from './primitives'

type Props = {
  items: GalleryItem[]
  index: number
  onClose: () => void
  onPrevious: () => void
  onNext: () => void
}

export function GalleryLightbox({ items, index, onClose, onPrevious, onNext }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchStartX = useRef<number | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const [pan, setPan] = useState({ x: 50, y: 50 })
  const handlers = useRef({ onClose, onPrevious, onNext })
  handlers.current = { onClose, onPrevious, onNext }

  useEffect(() => {
    setZoomed(false)
    setPan({ x: 50, y: 50 })
  }, [index])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setBackgroundInert(true)
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        handlers.current.onClose()
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        event.stopPropagation()
        handlers.current.onPrevious()
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        event.stopPropagation()
        handlers.current.onNext()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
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
      setBackgroundInert(false)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return
    const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current
    if (Math.abs(delta) > 50) {
      if (delta < 0) handlers.current.onNext()
      else handlers.current.onPrevious()
    }
    touchStartX.current = null
  }

  const onImageClick = (event: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (!zoomed) {
      const rect = event.currentTarget.getBoundingClientRect()
      const x = ((event.clientX - rect.left) / rect.width) * 100
      const y = ((event.clientY - rect.top) / rect.height) * 100
      setPan({ x, y })
      setZoomed(true)
    } else {
      setZoomed(false)
    }
  }

  const onImageMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100))
    const y = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100))
    setPan({ x, y })
  }

  const item = items[index]
  const count = `${String(index + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      ref={dialogRef}
    >
      <div
        className="lightbox__backdrop"
        onClick={(event) => {
          if (event.target === event.currentTarget) handlers.current.onClose()
        }}
      />
      <div className="lightbox__inner">
        <div className="lightbox__top">
          <span className="lightbox__count">{count}</span>
          <button
            ref={closeRef}
            className="lightbox__close"
            type="button"
            aria-label="Close image viewer"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div
          className="lightbox__stage"
          key={item.id}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            className="lightbox__arrow"
            type="button"
            aria-label="Previous image"
            onClick={onPrevious}
          >
            <span aria-hidden="true">←</span>
          </button>
          <div
            className={`lightbox__zoom${zoomed ? ' is-zoomed' : ''}`}
            role="button"
            tabIndex={0}
            aria-pressed={zoomed}
            aria-label={zoomed ? 'Zoom out of image' : 'Zoom into image'}
            style={{ transformOrigin: `${pan.x}% ${pan.y}%` }}
            onClick={onImageClick}
            onMouseMove={onImageMove}
            onKeyDown={(event) => {
              if (event.key !== 'Enter' && event.key !== ' ') return
              event.preventDefault()
              setZoomed((current) => !current)
              setPan({ x: 50, y: 50 })
            }}
          >
            <ImageTile
              name={item.image}
              alt={item.alt}
              eager
              sizes="100vw"
              width={item.width}
              height={item.height}
              tone={item.tone}
              className="lightbox__image"
            />
          </div>
          <button
            className="lightbox__arrow"
            type="button"
            aria-label="Next image"
            onClick={onNext}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="lightbox__caption" aria-live="polite">
          <h3>{item.label}</h3>
          <p>{item.caption}</p>
        </div>
      </div>
    </div>
  )
}
