import { Reveal } from '@/components/ui/Reveal'
import { SampleTag } from '@/components/ui/SampleTag'
import { SGMark } from '@/components/brand/SGMark'
import { siteData } from '@/data/siteData'
import { AccentText } from '@/utils/AccentText'

/** Four "viewfinder" corner brackets that sit just outside the portrait frame. */
function Corners() {
  const c = 'absolute size-5 border-ember'
  return (
    <div aria-hidden className="pointer-events-none absolute -inset-3">
      <span className={`${c} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${c} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${c} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${c} bottom-0 right-0 border-b-2 border-r-2`} />
    </div>
  )
}

export function About() {
  const { about, brand } = siteData

  return (
    <section id="about" aria-labelledby="about-heading" className="section-y border-t border-line">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Portrait — stays in view while the longer text column scrolls on large screens */}
        <Reveal className="lg:col-span-5 lg:self-start">
          <div className="relative mx-auto w-full max-w-md lg:sticky lg:top-28 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-surface ring-1 ring-line">
              {about.photo ? (
                <img
                  src={about.photo}
                  alt={about.photoAlt}
                  width={960}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: about.photoPosition }}
                  className="size-full object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label={about.photoAlt}
                  className="grid size-full place-items-center bg-[radial-gradient(ellipse_at_50%_35%,#26150f_0%,#131315_70%)]"
                >
                  <div className="flex flex-col items-center gap-5">
                    <SGMark className="size-28 opacity-70" />
                    <span className="eyebrow">Portrait coming soon</span>
                  </div>
                </div>
              )}

              {/* Caption plate */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent p-5 pt-16 sm:p-6 sm:pt-20">
                <p className="display text-2xl leading-none sm:text-3xl">{brand.name}</p>
                <p className="eyebrow mt-3 !text-paper/70">{about.photoCaption.replace(`${brand.name} — `, '')}</p>
              </div>

              {!about.photo && (
                <span className="absolute left-4 top-4">
                  <SampleTag label="Placeholder" />
                </span>
              )}
            </div>
            <Corners />
          </div>
        </Reveal>

        {/* Copy */}
        <div className="lg:col-span-7 lg:pt-4">
          <Reveal>
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 id="about-heading" className="display mt-5 text-[2.75rem] sm:text-6xl lg:text-7xl">
              <AccentText text={about.title} />
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="mt-8 max-w-2xl space-y-5 text-pretty text-base leading-relaxed text-paper/85 sm:text-lg">
            {about.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.12} className="mt-10 max-w-2xl border-l-2 border-ember pl-6 sm:pl-8">
            <p className="eyebrow">Creative approach</p>
            <p className="display mt-4 text-balance text-[1.75rem] leading-[1.15] sm:text-4xl">{about.philosophy}</p>
          </Reveal>

          <Reveal delay={0.16} className="mt-12 grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="eyebrow">Focus areas</h3>
              <ul className="mt-4 space-y-3 text-sm sm:text-base">
                {about.skills.map((s) => (
                  <li key={s} className="flex items-center gap-3 text-paper/90">
                    <span aria-hidden className="size-1 shrink-0 rounded-full bg-ember" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="eyebrow">Experience</h3>
              <ul className="display mt-4 space-y-1 text-3xl leading-tight sm:text-4xl">
                {about.experience.split(' · ').map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
