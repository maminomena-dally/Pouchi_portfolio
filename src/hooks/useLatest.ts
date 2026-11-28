import { useLayoutEffect, useRef } from 'react'

/** Keeps a ref pointing at the latest value, so effects can read it without resubscribing. */
export function useLatest<T>(value: T) {
  const ref = useRef(value)
  useLayoutEffect(() => {
    ref.current = value
  })
  return ref
}
