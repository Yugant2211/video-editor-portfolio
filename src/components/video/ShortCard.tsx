import { useState } from 'react'
import { SampleTag } from '@/components/ui/SampleTag'
import type { VideoProject } from '@/data/types'
import { cn } from '@/utils/cn'
import { HoverPreviewVideo } from './HoverPreviewVideo'
import { PlayButton } from './PlayButton'
import { Thumbnail } from './Thumbnail'
import { toModalVideo } from './modalVideo'
import { useVideoModal } from './videoModalContext'

/**
 * Vertical 9:16 card for Reels / Shorts / TikToks.
 * - Click / tap / Enter opens the vertical player (or Drive prompt) in the modal.
 * - On hover-capable devices, MP4 sources or `previewUrl` clips show a muted looping preview.
 */
export function ShortCard({
  project,
  index,
  playlist,
}: {
  project: VideoProject
  index?: number
  playlist?: VideoProject[]
}) {
  const { open } = useVideoModal()
  const [previewing, setPreviewing] = useState(false)
  const [previewReady, setPreviewReady] = useState(false)
  const previewSrc = project.previewUrl ?? (project.source.type === 'mp4' ? project.source.url : undefined)

  return (
    <article className="w-[62vw] max-w-[17rem] shrink-0 snap-start sm:w-auto sm:max-w-none sm:shrink">
      <button
        type="button"
        onClick={() =>
          open(
            toModalVideo(project, 'portrait'),
            playlist?.map((p) => toModalVideo(p, 'portrait')),
          )
        }
        onMouseEnter={() => setPreviewing(true)}
        onMouseLeave={() => setPreviewing(false)}
        onFocus={() => setPreviewing(true)}
        onBlur={() => setPreviewing(false)}
        aria-label={`Play reel: ${project.title}`}
        className="group/play group relative block aspect-[9/16] w-full overflow-hidden rounded-[var(--radius-card)] bg-surface text-left ring-1 ring-line transition-[box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:ring-paper/30"
      >
        <Thumbnail
          source={project.source}
          src={project.thumbnail}
          previewUrl={project.previewUrl}
          alt={`Thumbnail for ${project.title}`}
          width={720}
          height={1280}
          className="absolute inset-0 size-full"
        />

        <HoverPreviewVideo src={previewSrc} active={previewing} onReadyChange={setPreviewReady} />

        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/10"
        />

        {project.isPlaceholder && (
          <span className="absolute left-3 top-3">
            <SampleTag />
          </span>
        )}

        <span
          className={cn(
            'absolute inset-0 grid place-items-center transition-opacity duration-300',
            previewReady && 'opacity-0',
          )}
        >
          <PlayButton size="sm" />
        </span>

        {typeof index === 'number' && (
          <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
            <span className="eyebrow !text-paper/70" aria-hidden>
              {String(index + 1).padStart(2, '0')}
            </span>
          </span>
        )}
      </button>

      <h3 className="mt-3 text-base font-medium leading-snug tracking-tight">{project.title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-mute">{project.description}</p>
    </article>
  )
}
