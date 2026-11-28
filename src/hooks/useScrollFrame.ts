import { useEffect } from 'react'
import { useLatest } from './useLatest'

/** Runs `onFrame` at most once per animation frame while the page scrolls or resizes. */
export function useScrollFrame(onFrame: () => void): void {
  const callback = useLatest(onFrame)

  useEffect(() => {
    let frame = 0
    const schedule = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        callback.current()
      })
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [callback])
}
