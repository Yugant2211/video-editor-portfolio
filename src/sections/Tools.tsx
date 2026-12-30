import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { siteData } from '@/data/siteData'
import type { Tool } from '@/data/types'
import { useState } from 'react'

const BOX = 'size-9 shrink-0'

function ToolLogo({ tool }: { tool: Tool }) {
  const [failed, setFailed] = useState(false)
  if (tool.logoSrc && !failed) {
    return <img src={tool.logoSrc} alt="" className={`${BOX} object-contain`} onError={() => setFailed(true)} />
  }
  if (tool.logoPath) {
    // Blender's brand orange.
    return (
      <svg viewBox="0 0 24 24" aria-hidden className={`${BOX} fill-[#e87d0d]`}>
        <path d={tool.logoPath} />
      </svg>
    )
  }
  return <tool.icon aria-hidden className={`${BOX} text-paper`} strokeWidth={1.25} />
}

export function Tools() {
  const { tools } = siteData
  if (tools.items.length === 0) return null
  return (
    <section id="tools" aria-labelledby="tools-heading" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading
          id="tools-heading"
          eyebrow={tools.eyebrow}
          title={tools.title}
          description={tools.description}
        />
        <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:mt-20 lg:grid-cols-4">
          {tools.items.map((t, i) => (
            <Reveal as="li" key={t.id} delay={(i % 4) * 0.07} className="bg-ink">
              <div className="group flex h-full flex-col p-6 transition-colors duration-500 hover:bg-surface sm:p-8">
                <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                  <ToolLogo tool={t} />
                  <h3 className="text-lg font-medium leading-snug tracking-tight sm:text-xl">{t.name}</h3>
                </div>
                <p className="mt-4 text-sm text-mute">{t.category}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
