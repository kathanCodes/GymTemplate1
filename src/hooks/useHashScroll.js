import { useEffect } from 'react'

/**
 * Deep links such as /#research arrive before React has rendered the target,
 * so the browser cannot scroll to it. Scroll once the page is in the DOM.
 */
export default function useHashScroll(ready = true) {
  useEffect(() => {
    if (!ready || !window.location.hash) return
    let target
    try {
      target = document.querySelector(decodeURIComponent(window.location.hash))
    } catch {
      return // not a valid selector, e.g. "#/route"
    }
    // Instant: a smooth scroll started during the first layout is cancelled by the browser.
    target?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [ready])
}
