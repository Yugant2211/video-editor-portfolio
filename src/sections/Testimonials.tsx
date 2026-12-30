import { Reveal } from '@/components/ui/Reveal'
import { SampleTag } from '@/components/ui/SampleTag'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { siteData } from '@/data/siteData'

/** Renders only what's in siteData. Sample cards are visibly tagged and carry no ratings, logos or real names. */
export function Testimonials() {
  const { testimonials } = siteData
  if (testimonials.items.length === 0) return null

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading
          id="testimonials-heading"
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
          description={testimonials.description}
        />

        <ul className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-3">
          {testimonials.items.map((t, i) => (
            <Reveal as="li" key={t.id} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-surface p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <span aria-hidden className="display text-5xl leading-none text-ember">
                    “
                  </span>
                  {t.isPlaceholder && <SampleTag label="Sample — replace" />}
                </div>
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-paper/90 sm:text-lg">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 border-t border-line pt-5">
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="mt-0.5 text-sm text-mute">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
