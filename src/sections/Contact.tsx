import { Camera, ExternalLink, Mail, MessageCircle, Phone, Video, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { siteData } from '@/data/siteData'
import type { SocialLink } from '@/data/types'
import { AccentText } from '@/utils/AccentText'

// lucide-react ships no brand logos, so neutral icons are paired with the platform name.
const socialIcons: Partial<Record<SocialLink['id'], LucideIcon>> = {
  instagram: Camera,
  youtube: Video,
  vimeo: Video,
}

export function Contact() {
  const { contact } = siteData
  const whatsappHref =
    `https://wa.me/${contact.whatsappNumber}` +
    (contact.whatsappMessage ? `?text=${encodeURIComponent(contact.whatsappMessage)}` : '')
  const telHref = `tel:${contact.phone.tel}`
  const mailHref = `mailto:${contact.email}`

  const details = [
    { label: 'Phone', value: contact.phone.display, href: telHref, icon: Phone },
    { label: 'WhatsApp', value: 'Start a chat', href: whatsappHref, icon: MessageCircle, external: true },
    { label: 'Email', value: contact.email, href: mailHref, icon: Mail },
  ]

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-y relative overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-1/2 left-1/2 size-[50rem] -translate-x-1/2 rounded-full bg-ember/[0.08] blur-[140px]"
      />
      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow">{contact.eyebrow}</p>
          <h2 id="contact-heading" className="display mt-5 text-[3.25rem] sm:text-7xl lg:text-[8rem]">
            {contact.headline.map((line, i) => (
              <span key={i} className="block">
                <AccentText text={line} />
              </span>
            ))}
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 max-w-md text-pretty text-base leading-relaxed text-mute sm:text-lg">
          <p>{contact.description}</p>
        </Reveal>

        {/* Prominent primary CTA + two alternatives */}
        <Reveal delay={0.16} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button href={whatsappHref} target="_blank" rel="noopener noreferrer" size="lg" arrow className="w-full sm:w-auto">
            <MessageCircle aria-hidden className="size-5" />
            {contact.cta.label}
          </Button>
          <Button href={telHref} variant="ghost" size="lg" className="w-full sm:w-auto">
            <Phone aria-hidden className="size-4" />
            Call
          </Button>
          <Button href={mailHref} variant="ghost" size="lg" className="w-full sm:w-auto">
            <Mail aria-hidden className="size-4" />
            Email
          </Button>
        </Reveal>

        <Reveal delay={0.2}>
          <dl className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-3">
            {details.map((d) => (
              <div key={d.label} className="bg-ink">
                <a
                  href={d.href}
                  {...(d.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex min-h-24 flex-col justify-between gap-6 p-6 transition-colors duration-500 hover:bg-surface sm:p-7"
                >
                  <dt className="eyebrow flex items-center gap-2">
                    <d.icon aria-hidden className="size-3.5 text-ember" />
                    {d.label}
                  </dt>
                  <dd className="m-0 break-words text-lg tracking-tight sm:text-xl">{d.value}</dd>
                </a>
              </div>
            ))}
          </dl>
        </Reveal>

        {contact.socials.length > 0 && (
          <Reveal delay={0.24} className="mt-6 flex flex-wrap items-center gap-x-2 text-sm text-mute">
            {contact.socials.map((s) => {
              const Icon = socialIcons[s.id] ?? ExternalLink
              return (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 px-2 transition-colors hover:text-paper"
                >
                  <Icon aria-hidden className="size-4" />
                  {s.label}
                </a>
              )
            })}
          </Reveal>
        )}
      </div>
    </section>
  )
}
