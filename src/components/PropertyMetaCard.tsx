import type { SceneMeta } from '../data/scenes'

export function PropertyMetaCard({ items }: { items: SceneMeta[] }) {
  return (
    <dl className="meta-card">
      {items.map((item) => (
        <div className="meta-card__row" key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
