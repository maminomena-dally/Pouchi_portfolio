import { useState } from 'react'
import { useScrollFrame } from './useScrollFrame'

/** Scroll-spy: id of the last section whose top passed 40% of the viewport. */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState(ids[0] ?? '')

  useScrollFrame(() => {
    const root = document.documentElement
    const atBottom = root.scrollTop >= root.scrollHeight - root.clientHeight - 4
    let current = ids[0] ?? ''
    if (atBottom) {
      current = ids.at(-1) ?? current
    } else {
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id
      }
    }
    setActive((prev) => (prev === current ? prev : current))
  })

  return active
}
