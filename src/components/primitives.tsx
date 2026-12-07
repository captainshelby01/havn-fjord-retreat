import type { ReactNode } from 'react'

export type Tone = 'light' | 'dark'

export type MetaItem = {
  label: string
  value: string
}

export function Eyebrow({
  children,
  tone = 'light',
  rule = true,
}: {
  children: ReactNode
  tone?: Tone
  rule?: boolean
}) {
  return (
    <p className={`eyebrow eyebrow--${tone}`}>
      {children}
      {rule && <span className="eyebrow__rule" aria-hidden="true" />}
    </p>
  )
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  accent,
  lead,
  tone = 'light',
}: {
  id?: string
  eyebrow: string
  title: string
  accent?: string
  lead?: string
  tone?: Tone
}) {
  return (
    <header className={`section-heading section-heading--${tone}`}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 className="section-heading__title" id={id}>
        <span>{title}</span>
        {accent && <em>{accent}</em>}
      </h2>
      {lead && <p className="section-heading__lead">{lead}</p>}
    </header>
  )
}

export function TextLink({
  href,
  onClick,
  children,
}: {
  href?: string
  onClick?: () => void
  children: ReactNode
}) {
  const content = (
    <>
      {children}
      <span aria-hidden="true">→</span>
    </>
  )

  return href ? (
    <a className="inline-link" href={href}>
      {content}
    </a>
  ) : (
    <button className="inline-link" type="button" onClick={onClick}>
      {content}
    </button>
  )
}

export function MetaList({ items }: { items: MetaItem[] }) {
  return (
    <dl className="meta-list">
      {items.map((item) => (
        <div className="meta-list__row" key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function ImageTile({
  name,
  alt,
  className = '',
  eager = false,
  sizes = '100vw',
  width = 1920,
  height = 1080,
  tone,
  objectPosition,
}: {
  name: string
  alt: string
  className?: string
  eager?: boolean
  sizes?: string
  width?: number
  height?: number
  tone?: 'cool' | 'warm'
  objectPosition?: string
}) {
  const srcSet = (format: string) =>
    [960, 1440, 1920].map((width) => `/images/${name}-${width}.${format} ${width}w`).join(', ')

  const classes = [tone ? `media--${tone}` : '', className].filter(Boolean).join(' ')

  return (
    <picture className={classes}>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={`/images/${name}-1440.jpg`}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        style={objectPosition ? { objectPosition } : undefined}
      />
    </picture>
  )
}
