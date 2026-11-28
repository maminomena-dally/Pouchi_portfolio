import { useRef } from 'react'
import { useScrollFrame } from '@/hooks/useScrollFrame'

/** Thin accent bar showing reading progress. Updates the DOM directly to avoid re-renders. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)

  useScrollFrame(() => {
    const root = document.documentElement
    const max = root.scrollHeight - root.clientHeight
    const progress = max > 0 ? root.scrollTop / max : 0
    if (bar.current) bar.current.style.transform = `scaleX(${progress})`
  })

  return (
    <div className="h-0.5" aria-hidden="true">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-accent" />
    </div>
  )
}
