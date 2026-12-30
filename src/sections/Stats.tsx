import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { siteData } from '@/data/siteData'

/** Splits "750K+" into { n: 750, rest: "K+" }. Non-numeric values are shown as-is. */
function parseStat(value: string): { n: number; rest: string } | null {
  const m = value.match(/^(\d+)(.*)$/)
  return m ? { n: Number(m[1]), rest: m[2] } : null
}

function CountUp({ value, active }: { value: string; active: boolean }) {
  const reduce = useReducedMotion()
  const parsed = parseStat(value)
  const target = parsed?.n ?? 0
  const [n, setN] = useState(0)

  useEffect(() => {
    if (reduce) return
    if (!active) {
      setN(0)
      return
    }
    const controls = animate(0, target, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    })
    return () => controls.stop()
  }, [active, reduce, target])

  if (!parsed) return <span>{value}</span>
  return (
    <span>
      {/* Screen readers get the final value immediately; the animation is visual only. */}
      <span className="sr-only">{value}</span>
      <span aria-hidden className="tabular-nums">
        {reduce ? target : n}
        {parsed.rest}
      </span>
    </span>
  )
}

export function Stats() {
  const { stats } = siteData
  const ref = useRef<HTMLDListElement>(null)
  // Start once 30% is on screen; reset only after it has left completely.
  const entered = useInView(ref, { amount: 0.3 })
  const touching = useInView(ref)
  const [active, setActive] = useState(false)
  useEffect(() => {
    if (entered) setActive(true)
    else if (!touching) setActive(false)
  }, [entered, touching])
  if (stats.items.length === 0) return null
  return (
    <section aria-label="Key numbers" className="border-t border-line">
      <div className="container-x py-14 lg:py-20">
        <p className="eyebrow">{stats.eyebrow}</p>
        <dl ref={ref} className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          {stats.items.map((s) => (
            <div key={s.id} className="flex flex-col-reverse justify-end gap-3 bg-ink p-6 sm:p-8">
              <dt className="eyebrow !leading-snug">{s.label}</dt>
              <dd className="display m-0 text-[3.25rem] sm:text-6xl lg:text-7xl">
                <CountUp value={s.value} active={active} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
