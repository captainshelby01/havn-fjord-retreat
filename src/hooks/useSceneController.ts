import { useCallback, useEffect, useRef, useState } from 'react'
import { scenes, sceneById, sceneIndex } from '../data/scenes'

export type Direction = 'forward' | 'backward'

export function useSceneController(duration: number) {
  const [currentId, setCurrentId] = useState('exterior')
  const [previousId, setPreviousId] = useState<string | null>(null)
  const [direction, setDirection] = useState<Direction>('forward')
  const [transitionKey, setTransitionKey] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const currentRef = useRef(currentId)
  const timerRef = useRef<number | null>(null)
  currentRef.current = currentId

  const goTo = useCallback(
    (target: string) => {
      const current = currentRef.current
      if (target === current || isTransitioning || !scenes.some((scene) => scene.id === target)) return

      setDirection(sceneIndex(target) >= sceneIndex(current) ? 'forward' : 'backward')
      setPreviousId(current)
      setCurrentId(target)
      setTransitionKey((key) => key + 1)
      setIsTransitioning(true)

      if (timerRef.current) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => {
        setPreviousId(null)
        setIsTransitioning(false)
        timerRef.current = null
      }, duration)
    },
    [duration, isTransitioning],
  )

  const step = useCallback(
    (delta: number) => {
      const current = sceneById(currentRef.current)
      goTo(delta > 0 ? current.nextScene : current.previousScene)
    },
    [goTo],
  )

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    },
    [],
  )

  return { currentId, previousId, direction, transitionKey, isTransitioning, goTo, step }
}
