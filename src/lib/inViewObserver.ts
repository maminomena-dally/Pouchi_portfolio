type Callback = () => void

const callbacks = new WeakMap<Element, Callback>()
let observer: IntersectionObserver | null = null

/** Single shared IntersectionObserver for every reveal-on-scroll element. */
function getObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        callbacks.get(entry.target)?.()
        unobserveOnce(entry.target)
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  )
  return observer
}

/** Calls `onVisible` the first time `el` enters the viewport. Returns a cleanup. */
export function observeOnce(el: Element, onVisible: Callback): () => void {
  if (typeof IntersectionObserver === 'undefined') {
    onVisible()
    return () => {}
  }
  callbacks.set(el, onVisible)
  getObserver().observe(el)
  return () => unobserveOnce(el)
}

function unobserveOnce(el: Element) {
  callbacks.delete(el)
  observer?.unobserve(el)
}
