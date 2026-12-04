import { useEffect, useRef } from 'react'

export function usePointerParallax<T extends HTMLElement>(enabled: boolean) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || !enabled || window.matchMedia('(pointer: coarse)').matches) return

    let frame = 0
    let x = 0
    let y = 0

    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect()
      x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      y = ((event.clientY - rect.top) / rect.height - 0.5) * 2
      if (frame) return
      frame = requestAnimationFrame(() => {
        element.style.setProperty('--parallax-x', `${(x * 12).toFixed(2)}px`)
        element.style.setProperty('--parallax-y', `${(y * 8).toFixed(2)}px`)
        frame = 0
      })
    }

    const onLeave = () => {
      element.style.setProperty('--parallax-x', '0px')
      element.style.setProperty('--parallax-y', '0px')
    }

    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerleave', onLeave)

    return () => {
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [enabled])

  return ref
}
