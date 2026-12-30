import { useState } from 'react'
import type { VideoProject } from '@/data/types'
import { cn } from '@/utils/cn'
import { SampleTag } from '@/components/ui/SampleTag'
import { HoverPreviewVideo } from './HoverPreviewVideo'
import { PlayButton } from './PlayButton'
import { Thumbnail } from './Thumbnail'
import { toModalVideo } from './modalVideo'
import { useVideoModal } from './videoModalContext'

interface VideoCardProps {
  project: VideoProject
  /** First/hero card gets a larger layout */
  featured?: boolean
  index?: number
  /** All projects in this gallery, enabling Prev/Next inside the modal */
  playlist?: VideoProject[]
}

/**
 * 16:9 long-form card. Shows a thumbnail (plus muted MP4 hover preview when available)
 * until clicked — the full player or Drive link prompt opens in the modal.
 */
export function VideoCard({ project, featured = false, index, playlist }: VideoCardProps) {
  const { open } = useVideoModal()
  const [previewing, setPreviewing] = useState(false)
  const [previewReady, setPreviewReady] = useState(false)
  const previewSrc = project.previewUrl ?? (project.source.type === 'mp4' ? project.source.url : undefined)

  return (
    <article className={cn('group', featured && 'lg:col-span-2')}>
      <button
        type="button"
        onClick={() =>
          open(
            toModalVideo(project, 'landscape'),
            playlist?.map((p) => toModalVideo(p, 'landscape')),
          )
        }
        onMouseEnter={() => setPreviewing(true)}
        onMouseLeave={() => setPreviewing(false)}
        onFocus={() => setPreviewing(true)}
        onBlur={() => setPreviewing(false)}
        aria-label={`Play video: ${project.title}`}
        className="group/play relative block aspect-video w-full overflow-hidden rounded-[var(--radius-card)] bg-surface text-left ring-1 ring-line transition-[box-shadow] duration-500 hover:ring-paper/30"
      >
        <Thumbnail
          source={project.source}
          src={project.thumbnail}
          previewUrl={project.previewUrl}
          alt={`Thumbnail for ${project.title}`}
          width={1280}
          height={720}
          className="absolute inset-0 size-full transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.04]"
        />
        <HoverPreviewVideo src={previewSrc} active={previewing} onReadyChange={setPreviewReady} />
        <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/10" aria-hidden />

        {project.isPlaceholder && (
          <span className="absolute left-3 top-3 sm:left-4 sm:top-4">
            <SampleTag />
          </span>
        )}

        {project.duration && (
          <span className="absolute bottom-3 right-3 rounded-[3px] bg-ink/75 px-1.5 py-1 text-xs tabular-nums leading-none text-paper sm:bottom-4 sm:right-4">
            {project.duration}
          </span>
        )}

        <span
          className={cn(
            'absolute inset-0 grid place-items-center transition-opacity duration-300',
            previewReady && 'opacity-0',
          )}
        >
          <PlayButton size={featured ? 'lg' : 'md'} />
        </span>
      </button>

      <div className="mt-4 flex items-start gap-4">
        {typeof index === 'number' && (
          <span className="eyebrow pt-1.5" aria-hidden>
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
        <div className="min-w-0">
          <h3 className="text-lg font-medium leading-snug tracking-tight sm:text-xl">{project.title}</h3>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-mute sm:text-base">
            {project.description}
          </p>
        </div>
      </div>
    </article>
  )
}
