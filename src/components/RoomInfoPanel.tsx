import { PropertyMetaCard } from './PropertyMetaCard'

type Props = {
  scene: import('../data/scenes').Scene
  transitionKey: number
  onNavigate: (id: string) => void
  onEnquire: () => void
}

export function RoomInfoPanel({ scene, transitionKey, onNavigate, onEnquire }: Props) {
  return (
    <aside
      key={`${scene.id}-${transitionKey}`}
      className="info-panel"
      aria-label={`${scene.label} details`}
    >
      <div className="info-panel__head">
        <span className="info-panel__label">{scene.label}</span>
        <span className="info-panel__index">{scene.eyebrow.split(' / ')[0]}</span>
      </div>
      <p className="info-panel__description">{scene.description}</p>
      <PropertyMetaCard items={scene.meta} />
      <div className="info-panel__actions">
        {scene.actions.map((action) => {
          if (action.enquire) {
            return (
              <button className="text-link" type="button" key={action.label} onClick={onEnquire}>
                {action.label}
                <span aria-hidden="true">↗</span>
              </button>
            )
          }
          if (action.href) {
            return (
              <a className="text-link" href={action.href} key={action.label}>
                {action.label}
                <span aria-hidden="true">↗</span>
              </a>
            )
          }
          return (
            <button
              className="text-link"
              type="button"
              key={action.label}
              onClick={() => action.target && onNavigate(action.target)}
            >
              {action.label}
              <span aria-hidden="true">→</span>
            </button>
          )
        })}
      </div>
    </aside>
  )
}
