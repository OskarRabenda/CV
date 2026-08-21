import { useLayoutEffect, useRef, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Reveal-on-scroll that fails safe: the element renders visible, and only gets
 * hidden once we know an observer is actually watching it. If JS never runs,
 * IntersectionObserver is missing, or the visitor asked for reduced motion, the
 * content simply stays on screen rather than being stranded at opacity 0.
 */
export function useReveal() {
  const ref = useRef(null)
  const [isHidden, setIsHidden] = useState(false)

  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsHidden(false)
        observer.disconnect()
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )

    // Hide before paint, so there is no flash of the un-animated card.
    setIsHidden(true)
    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  return [ref, isHidden]
}
