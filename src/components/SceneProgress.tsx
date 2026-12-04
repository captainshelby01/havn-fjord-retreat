import { scenes } from '../data/scenes'

type Props = {
  currentId: string
  onSelect: (id: string) => void
}

export function SceneProgress({ currentId, onSelect }: Props) {
  const currentIndex = scenes.findIndex((scene) => scene.id === currentId)

  return (
    <nav className="progress" aria-label="Property scenes">
      {scenes.map((scene, index) => (
        <button
          className={[
            'progress__segment',
            index === currentIndex ? 'is-active' : '',
            index < currentIndex ? 'is-complete' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          key={scene.id}
          type="button"
          onClick={() => onSelect(scene.id)}
          aria-label={`Go to ${scene.label}`}
          aria-current={index === currentIndex ? 'step' : undefined}
        >
          <span className="progress__fill" />
        </button>
      ))}
    </nav>
  )
}
