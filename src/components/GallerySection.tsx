import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { galleryItems } from '../data/gallery'
import { GalleryLightbox } from './GalleryLightbox'
import { ImageTile, SectionHeading } from './primitives'

const wideSizes = '(max-width: 1024px) 100vw, 50vw'
const tileSizes = '(max-width: 760px) 100vw, (max-width: 1024px) 50vw, 25vw'

export function GallerySection() {
  const [index, setIndex] = useState<number | null>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const closeLightbox = () => {
    setIndex(null)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }

  const previous = () =>
    setIndex((current) => (current === null ? null : (current - 1 + galleryItems.length) % galleryItems.length))

  const next = () =>
    setIndex((current) => (current === null ? null : (current + 1) % galleryItems.length))

  return (
    <>
      <section className="section section--gallery" id="gallery" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHeading
            id="gallery-title"
            eyebrow="The gallery"
            title="A closer"
            accent="look"
            lead="The house, the rooms and the landscape around them. Select any image to view it larger."
            tone="dark"
          />

          <div className="gallery-grid">
            {galleryItems.map((item, itemIndex) => (
              <button
                className={`gallery-tile${item.wide ? ' gallery-tile--wide' : ''}`}
                type="button"
                key={item.id}
                aria-label={`View image ${itemIndex + 1} of ${galleryItems.length}: ${item.label}`}
                onClick={(event) => {
                  triggerRef.current = event.currentTarget
                  setIndex(itemIndex)
                }}
              >
                <ImageTile
                  name={item.image}
                  alt={item.alt}
                  sizes={item.wide ? wideSizes : tileSizes}
                  width={item.width}
                  height={item.height}
                  tone={item.tone}
                  objectPosition={item.objectPosition}
                />
                <span className="gallery-tile__caption">
                  <span className="gallery-tile__label">{item.label}</span>
                  <span className="gallery-tile__hint" aria-hidden="true">↗</span>
                </span>
              </button>
            ))}
          </div>

          <p className="gallery__note">
            Use the arrow keys to move between images in the viewer. Press Escape to close.
          </p>
        </div>
      </section>

      {index !== null &&
        createPortal(
          <GalleryLightbox
            items={galleryItems}
            index={index}
            onClose={closeLightbox}
            onPrevious={previous}
            onNext={next}
          />,
          document.body,
        )}
    </>
  )
}
