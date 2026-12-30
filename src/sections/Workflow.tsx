import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { siteData } from '@/data/siteData'

/**
 * Five-step process. The connecting line fills as you scroll (the "playhead" idea).
 * Vertical on mobile/tablet, horizontal on large screens.
 */
export function Workflow() {
  const { workflow } = siteData
  const reduce = useReducedMotion()
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })
  const fill = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1])

  return (
    <section id="process" aria-labelledby="process-heading" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading
          id="process-heading"
          eyebrow={workflow.eyebrow}
          title={workflow.title}
          description={workflow.description}
        />

        <ol ref={listRef} className="relative mt-14 grid gap-10 lg:mt-24 lg:grid-cols-5 lg:gap-8">
          {/* Track + fill — vertical (mobile) */}
          <span aria-hidden className="absolute bottom-2 left-[0.9rem] top-2 w-px bg-line lg:hidden" />
          <motion.span
            aria-hidden
            style={{ scaleY: fill }}
            className="absolute bottom-2 left-[0.9rem] top-2 w-px origin-top bg-ember lg:hidden"
          />
          {/* Track + fill — horizontal (desktop) */}
          <span aria-hidden className="absolute left-0 right-0 top-[0.9rem] hidden h-px bg-line lg:block" />
          <motion.span
            aria-hidden
            style={{ scaleX: fill }}
            className="absolute left-0 right-0 top-[0.9rem] hidden h-px origin-left bg-ember lg:block"
          />

          {workflow.steps.map((step, i) => (
            <Reveal as="li" key={step.id} delay={i * 0.08} className="relative pl-12 lg:pl-0 lg:pt-14">
              <span
                aria-hidden
                className="absolute left-0 top-0 grid size-[1.875rem] place-items-center rounded-full border border-line bg-ink text-xs tabular-nums text-paper"
              >
                {i + 1}
              </span>
              <h3 className="text-lg font-medium leading-snug tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
