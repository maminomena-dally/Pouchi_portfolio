import { useEffect } from 'react'
import { useLatest } from './useLatest'

type KeyMap = Partial<Record<string, () => void>>

/** Global keyboard shortcuts, ignored while typing in form fields. */
export function useKeyDown(keys: KeyMap, enabled = true): void {
  const map = useLatest(keys)

  useEffect(() => {
    if (!enabled) return
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return
      map.current[e.key]?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [enabled, map])
}
