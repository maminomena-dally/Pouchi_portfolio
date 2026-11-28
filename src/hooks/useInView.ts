import { useCallback, useState } from 'react'
import { observeOnce } from '@/lib/inViewObserver'

/** Returns a callback ref and whether the element has entered the viewport (once). */
export function useInView<T extends Element>() {
  const [visible, setVisible] = useState(false)
  const ref = useCallback((el: T | null) => {
    if (!el) return
    return observeOnce(el, () => setVisible(true))
  }, [])
  return [ref, visible] as const
}
