import { Check, Plus } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { siteData } from '@/data/siteData'
import { cn } from '@/utils/cn'

/**
 * Optional blocks. Each is hidden unless `enabled: true` in siteData.optional.
 * They ship with bracketed placeholders only — no invented client numbers, prices or answers.
 */

export function Pricing() {
  const { pricing } = siteData.optional
  if (!pricing.enabled || pricing.plans.length === 0) return null
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading
          id="pricing-heading"
          eyebrow={pricing.eyebrow}
          title={pricing.title}
          description={pricing.description}
        />
        <ul className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-3">
          {pricing.plans.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.08}>
              <div
                className={cn(
                  'flex h-full flex-col rounded-[var(--radius-card)] border p-8',
                  p.highlighted ? 'border-ember bg-surface' : 'border-line',
                )}
              >
                <h3 className="eyebrow">{p.name}</h3>
                <p className="display mt-5 text-6xl">
                  {p.price}
                  {p.unit && <span className="ml-2 font-sans text-base text-mute">{p.unit}</span>}
                </p>
                <p className="mt-4 text-sm text-mute">{p.description}</p>
                <ul className="mt-8 space-y-3 text-sm">
                  {p.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-3">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-ember" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Faq() {
  const { faq } = siteData.optional
  if (!faq.enabled || faq.items.length === 0) return null
  return (
    <section id="faq" aria-labelledby="faq-heading" className="section-y border-t border-line">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="faq-heading" eyebrow={faq.eyebrow} title={faq.title} />
        </div>
        <div className="lg:col-span-7">
          {/* Native <details>: keyboard + screen-reader accessible with zero JS */}
          {faq.items.map((f) => (
            <details key={f.id} className="group border-b border-line py-5 first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg [&::-webkit-details-marker]:hidden">
                {f.question}
                <Plus
                  aria-hidden
                  className="size-5 shrink-0 text-ember transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="mt-3 max-w-xl text-mute">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
