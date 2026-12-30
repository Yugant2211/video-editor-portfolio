import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { siteData } from '@/data/siteData'

export function Creators() {
  const { creators } = siteData
  if (creators.items.length === 0) return null
  return (
    <section id="creators" aria-labelledby="creators-heading" className="section-y border-t border-line">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="creators-heading"
            eyebrow={creators.eyebrow}
            title={creators.title}
            description={creators.description}
          />
        </div>
        <ol className="lg:col-span-7">
          {creators.items.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 0.08}>
              <div className="group flex items-center gap-4 border-b border-line py-6 transition-colors duration-500 first:border-t hover:border-paper/30 sm:gap-6 sm:py-6">
                <span className="eyebrow w-6 shrink-0" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <img
                  src={c.photo}
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="size-14 shrink-0 rounded-full object-cover ring-1 ring-line transition-shadow duration-500 group-hover:ring-ember sm:size-16"
                />
                <span className="display text-2xl transition-colors duration-500 group-hover:text-ember sm:text-3xl">
                  {c.name}
                </span>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
