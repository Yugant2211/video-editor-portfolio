import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ShortCard } from '@/components/video/ShortCard'
import { VideoCard } from '@/components/video/VideoCard'
import { siteData } from '@/data/siteData'

export function ShortForm() {
  const { shortForm } = siteData
  const { projects } = shortForm
  const portrait = projects.filter((p) => p.format !== 'long')
  const landscape = projects.filter((p) => p.format === 'long')

  return (
    <section id="reels" aria-labelledby="short-heading" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading
          id="short-heading"
          eyebrow={shortForm.eyebrow}
          title={shortForm.title}
          description={shortForm.description}
        />
      </div>

      {/*
        Mobile: horizontal scroll-snap carousel that bleeds to the screen edge (portrait cards stay portrait).
        ≥ sm: regular grid, 3 columns, 4 on large screens.
      */}
      <div className="container-x mt-14 lg:mt-20">
        {projects.length === 0 ? (
          <p className="text-mute">Projects coming soon.</p>
        ) : (
          <div className="space-y-12 lg:space-y-16">
            {landscape.length > 0 && (
              <ul
                className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:gap-x-8 lg:gap-y-16"
                aria-label="Landscape short-form projects"
              >
                {landscape.map((p, i) => {
                  const centerLast = landscape.length % 2 === 1 && i === landscape.length - 1
                  return (
                    <Reveal
                      as="li"
                      key={p.id}
                      delay={(i % 2) * 0.08}
                      className={
                        centerLast
                          ? 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.75rem)] lg:w-[calc(50%-1rem)]'
                          : undefined
                      }
                    >
                      <VideoCard project={p} playlist={projects} />
                    </Reveal>
                  )
                })}
              </ul>
            )}

            {portrait.length > 0 && (
              <Reveal>
                <ul
                  className="scrollbar-none -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4 lg:gap-8"
                  aria-label="Vertical short-form projects"
                >
                  {portrait.map((p) => (
                    <li key={p.id} className="contents">
                      <ShortCard project={p} playlist={projects} />
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
