import { useEffect, useRef, type TouchEvent } from 'react'
import { sceneById, scenes } from '../data/scenes'
import { usePointerParallax } from '../hooks/usePointerParallax'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useSceneController } from '../hooks/useSceneController'
import { RoomInfoPanel } from './RoomInfoPanel'
import { SceneBackground } from './SceneBackground'
import { SceneNavigation } from './SceneNavigation'
import { SceneProgress } from './SceneProgress'
import { SiteHeader } from './SiteHeader'

export function HeroSceneController() {
  const reducedMotion = useReducedMotion()
  const duration = reducedMotion ? 200 : 800
  const { currentId, previousId, direction, transitionKey, goTo, step } =
    useSceneController(duration)
  const heroRef = usePointerParallax<HTMLElement>(!reducedMotion)
  const touchStartX = useRef<number | null>(null)

  const scene = sceneById(currentId)
  const previousScene = previousId ? sceneById(previousId) : null

  useEffect(() => {
    const neighbours = [scene.previousScene, scene.nextScene]
    neighbours.forEach((id) => {
      const neighbour = scenes.find((item) => item.id === id)
      if (!neighbour) return
      const image = new Image()
      image.src = `/images/${neighbour.image}-1440.avif`
    })
  }, [scene.previousScene, scene.nextScene])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      const target = event.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return
      event.preventDefault()
      step(event.key === 'ArrowRight' ? 1 : -1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [step])

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return
    const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current
    if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1)
    touchStartX.current = null
  }

  return (
    <section
      className="hero"
      id="main"
      ref={heroRef}
      aria-label="Explore the property"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="hero__stage">
        {previousScene && (
          <SceneBackground
            scene={previousScene}
            role="previous"
            direction={direction}
            transitionKey={transitionKey}
          />
        )}
        <SceneBackground
          scene={scene}
          role="current"
          direction={direction}
          transitionKey={transitionKey}
          eager
        />
      </div>

      <div className="hero__scrim" aria-hidden="true" />

      <SiteHeader
        current={scene}
        onHome={() => goTo('exterior')}
        onHouse={() => goTo('lounge')}
        onBooking={() => goTo('booking')}
      />

      <div className="hero__content" key={`content-${scene.id}-${transitionKey}`}>
        <p className="hero__eyebrow">{scene.eyebrow}</p>
        <h1 className="hero__title">
          <span>{scene.title}</span>
          <em>{scene.accent}</em>
        </h1>
      </div>

      <RoomInfoPanel scene={scene} transitionKey={transitionKey} onNavigate={goTo} />

      <div className="hero__bottom">
        <p className="hero__hint">
          <span className="hero__hint-line" aria-hidden="true" />
          Move through the house
        </p>
        <SceneProgress currentId={currentId} onSelect={goTo} />
        <SceneNavigation onPrevious={() => step(-1)} onNext={() => step(1)} />
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Now showing: {scene.label}
      </p>
    </section>
  )
}
