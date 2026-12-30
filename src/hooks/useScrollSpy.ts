import { useEffect, useState } from 'react'

/**
 * Returns the id of the section the reader is currently "in": the last section whose top has
 * crossed 40% of the viewport height. Elements are looked up at scroll time (not on mount) so
 * lazy-loaded sections that mount later are still tracked. Updates are throttled with rAF.
 */
export function useScrollSpy(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join('|')

  useEffect(() => {
    const list = key.split('|')
    let frame = 0

    const compute = () => {
      frame = 0
      const line = window.innerHeight * 0.4
      let current: string | null = null
      for (const id of list) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= line && rect.bottom > line) current = id
      }
      setActive((prev) => (prev === current ? prev : current))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(compute)
    }

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    // Lazy sections change page height after mount; re-check once they've had time to load.
    const t = window.setTimeout(compute, 1500)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.clearTimeout(t)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [key])

  return active
}
