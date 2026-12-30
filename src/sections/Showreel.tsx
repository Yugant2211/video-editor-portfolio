import { useState } from 'react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { SampleTag } from '@/components/ui/SampleTag'
import { HoverPreviewVideo } from '@/components/video/HoverPreviewVideo'
import { PlayButton } from '@/components/video/PlayButton'
import { Thumbnail } from '@/components/video/Thumbnail'
import { useVideoModal } from '@/components/video/videoModalContext'
import { siteData } from '@/data/siteData'
import { cn } from '@/utils/cn'

export function Showreel() {
  const { showreel } = siteData
  const { open } = useVideoModal()
  const [previewing, setPreviewing] = useState(false)
  const [previewReady, setPreviewReady] = useState(false)
  const previewSrc = showreel.previewUrl ?? (showreel.source.type === 'mp4' ? showreel.source.url : undefined)

  return (
    <section id="showreel" aria-labelledby="showreel-heading" className="section-y pt-8 lg:pt-16">
      <div className="container-x">
        <SectionHeading
          id="showreel-heading"
          eyebrow={showreel.eyebrow}
          title={showreel.title}
          description={showreel.description}
        />

        <Reveal className="mt-12 lg:mt-16" y={40}>
          <button
            type="button"
            onClick={() =>
              open({
                source: showreel.source,
                title: 'Showreel',
                poster: showreel.thumbnail,
                previewUrl: showreel.previewUrl,
                orientation: 'landscape',
                category: 'Showreel',
                isPlaceholder: showreel.isPlaceholder,
              })
            }
            onMouseEnter={() => setPreviewing(true)}
            onMouseLeave={() => setPreviewing(false)}
            onFocus={() => setPreviewing(true)}
            onBlur={() => setPreviewing(false)}
            aria-label="Play showreel"
            className="group/play group relative block aspect-video w-full overflow-hidden rounded-[var(--radius-card)] bg-surface ring-1 ring-line transition-shadow duration-500 hover:ring-paper/30"
          >
            <Thumbnail
              source={showreel.source}
              src={showreel.thumbnail}
              previewUrl={showreel.previewUrl}
              alt="Showreel thumbnail"
              width={1280}
              height={720}
              className="absolute inset-0 size-full transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.03]"
            />
            <HoverPreviewVideo src={previewSrc} active={previewing} onReadyChange={setPreviewReady} />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/20" />
            {showreel.isPlaceholder && (
              <span className="absolute left-4 top-4">
                <SampleTag />
              </span>
            )}
            <span
              className={cn(
                'absolute inset-0 grid place-items-center transition-opacity duration-300',
                previewReady && 'opacity-0',
              )}
            >
              <PlayButton size="lg" />
            </span>
            <span className="eyebrow absolute bottom-4 left-4 !text-paper/80 sm:bottom-6 sm:left-6">
              Play showreel
            </span>
          </button>
        </Reveal>
      </div>
    </section>
  )
}
