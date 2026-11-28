const HEADER_OFFSET = 64

/** Smoothly scrolls to a section, compensating for the sticky header. */
export function scrollToSection(id: string): void {
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  history.replaceState(null, '', `#${id}`)
}
