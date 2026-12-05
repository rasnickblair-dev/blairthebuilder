import { useEffect, useRef } from "react"

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in")
      return
    }

    const mark = () => el.classList.add("is-in")
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          mark()
          observer.disconnect()
        }
      },
      { threshold: 0.18 },
    )
    observer.observe(el)
    const timer = window.setTimeout(mark, 1600)

    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  return ref
}
