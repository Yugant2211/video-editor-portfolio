import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { siteData } from '@/data/siteData'

export function Services() {
  const { services } = siteData

  return (
    <section id="services" aria-labelledby="services-heading" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading
          id="services-heading"
          eyebrow={services.eyebrow}
          title={services.title}
          description={services.description}
        />

        {/* Hairline-divided grid: borders do the separating, no card shadows or heavy rounding */}
        <ul className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:mt-20 xl:grid-cols-4">
          {services.items.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 3) * 0.07} className="bg-ink">
              <div className="group h-full p-7 transition-colors duration-500 hover:bg-surface sm:p-9">
                <div className="flex items-start justify-between">
                  <s.icon aria-hidden className="size-7 text-ember" strokeWidth={1.5} />
                  <span className="eyebrow" aria-hidden>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-10 text-xl font-medium tracking-tight sm:text-2xl">{s.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-mute sm:text-base">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
