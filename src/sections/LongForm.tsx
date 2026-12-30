import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { VideoCard } from '@/components/video/VideoCard'
import { siteData } from '@/data/siteData'

export function LongForm() {
  const { longForm } = siteData
  const { projects } = longForm

  return (
    <section id="work" aria-labelledby="long-heading" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading
          id="long-heading"
          eyebrow={longForm.eyebrow}
          title={longForm.title}
          description={longForm.description}
        />

        {projects.length === 0 ? (
          <p className="mt-16 text-mute">Projects coming soon.</p>
        ) : (
          <ul className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-y-12 lg:mt-20 lg:gap-y-16">
            {projects.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 0.08}>
                <VideoCard project={p} playlist={projects} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
