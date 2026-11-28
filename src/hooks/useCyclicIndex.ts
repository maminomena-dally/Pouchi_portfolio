import { useCallback, useState } from 'react'

/** Index that wraps around `length` (carousel-like navigation). */
export function useCyclicIndex(length: number, initial = 0) {
  const [index, setIndex] = useState(initial)
  const step = useCallback(
    (delta: number) => setIndex((i) => (i + delta + length) % length),
    [length],
  )
  const next = useCallback(() => step(1), [step])
  const prev = useCallback(() => step(-1), [step])
  return { index, setIndex, next, prev }
}
