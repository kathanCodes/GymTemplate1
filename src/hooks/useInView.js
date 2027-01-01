import { useEffect, useState } from 'react'

/**
 * True while the element in `ref` is on screen (and the tab is visible), so
 * continuous animations can pause when nobody can see them.
 */
export default function useInView(ref, rootMargin = '100px') {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return undefined
    let intersecting = false
    const update = () => setInView(intersecting && document.visibilityState === 'visible')
    const observer = new IntersectionObserver(
      ([entry]) => {
        intersecting = entry.isIntersecting
        update()
      },
      { rootMargin },
    )
    observer.observe(element)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [ref, rootMargin])

  return inView
}
