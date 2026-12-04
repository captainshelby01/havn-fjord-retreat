import type { Scene } from '../data/scenes'
import type { Direction } from '../hooks/useSceneController'

type Props = {
  scene: Scene
  role: 'current' | 'previous'
  direction: Direction
  transitionKey: number
  eager?: boolean
}

export function SceneBackground({ scene, role, direction, transitionKey, eager = false }: Props) {
  const name = scene.image
  const className = [
    'scene-bg',
    role === 'current' ? `scene-bg--enter-${direction}` : `scene-bg--exit-${direction}`,
  ].join(' ')

  const srcSet = (format: string) =>
    [960, 1440, 1920].map((width) => `/images/${name}-${width}.${format} ${width}w`).join(', ')

  return (
    <div key={`${role}-${scene.id}-${transitionKey}`} className={className} aria-hidden="true">
      <picture>
        <source type="image/avif" srcSet={srcSet('avif')} sizes="100vw" />
        <source type="image/webp" srcSet={srcSet('webp')} sizes="100vw" />
        <img
          src={`/images/${name}-1440.jpg`}
          alt=""
          width={1920}
          height={1080}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
        />
      </picture>
      <div className={`scene-bg__tint scene-bg__tint--${scene.tone}`} />
    </div>
  )
}
