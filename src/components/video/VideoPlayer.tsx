import { AlertTriangle, ExternalLink } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { VideoSource } from '@/data/types'
import { cn } from '@/utils/cn'
import { parseVideo, vimeoEmbedUrl, youTubeEmbedUrl } from '@/utils/parseVideoUrl'

interface VideoPlayerProps {
  source: VideoSource
  title: string
  poster?: string
  previewUrl?: string
  className?: string
  /** Start playback as soon as the player mounts. Only ever used after an explicit user click. */
  autoPlay?: boolean
  /** Optional cancel handler for external-link prompts (such as Google Drive). */
  onCancel?: () => void
}

/**
 * The real player. It is mounted ONLY after a user clicks a card, so no iframe or video
 * request is made until then.
 *
 * - YouTube / Vimeo → sandboxed provider iframe (privacy-friendly domains, fullscreen allowed)
 * - MP4            → native <video controls> (play/pause, seek, volume, fullscreen — incl. iOS)
 * - Google Drive   → clean prompt asking the visitor to open the full video in a new tab
 *
 * Invalid URLs and failed MP4 loads render a clear "unavailable" state instead of a blank box.
 */
export function VideoPlayer({
  source,
  title,
  poster,
  previewUrl,
  className,
  autoPlay = true,
  onCancel,
}: VideoPlayerProps) {
  const parsed = useMemo(() => parseVideo(source), [source])
  const [mp4Failed, setMp4Failed] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v || !autoPlay) return
    // Browsers may still block autoplay-with-sound; native controls remain available if so.
    v.play().catch(() => undefined)
  }, [autoPlay, parsed])

  if (!parsed || mp4Failed) {
    return (
      <div
        role="alert"
        className={cn(
          'flex h-full w-full flex-col items-center justify-center gap-3 bg-surface p-6 text-center',
          className,
        )}
      >
        <AlertTriangle aria-hidden className="size-7 text-ember" />
        <p className="text-sm font-medium text-paper">This video is unavailable right now.</p>
        <p className="max-w-xs text-xs text-mute">
          The link may be private, removed or mistyped.
        </p>
        {parsed && parsed.provider !== 'mp4' && (
          <a
            href={parsed.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1.5 text-xs text-paper underline underline-offset-4 hover:text-ember"
          >
            Open on {parsed.provider === 'youtube' ? 'YouTube' : parsed.provider === 'vimeo' ? 'Vimeo' : 'Google Drive'}
            <ExternalLink aria-hidden className="size-3" />
          </a>
        )}
      </div>
    )
  }

  if (parsed.provider === 'drive') {
    return (
      <div className={cn('relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-surface p-6 text-center', className)}>
        {previewUrl ? (
          <video
            src={previewUrl}
            muted
            loop
            playsInline
            autoPlay
            aria-hidden
            className="absolute inset-0 size-full object-cover opacity-25 blur-[2px]"
          />
        ) : poster ? (
          <img
            src={poster}
            alt=""
            aria-hidden
            className="absolute inset-0 size-full object-cover opacity-25 blur-[2px]"
          />
        ) : null}
        <div aria-hidden className="absolute inset-0 bg-ink/70" />

        <div className="relative z-10 flex max-w-sm flex-col items-center gap-3">
          <span className="eyebrow text-ember">Full video · Google Drive</span>
          <h3 className="text-lg font-medium text-paper sm:text-xl">{title}</h3>
          <p className="text-sm leading-relaxed text-paper/75">
            This full-resolution edit is hosted on Google Drive. Open it in a new tab to watch the complete video?
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={parsed.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onCancel}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-ember px-5 text-sm font-medium text-ink transition-opacity hover:opacity-90"
            >
              Open in new tab
              <ExternalLink aria-hidden className="size-4" />
            </a>
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="inline-flex h-11 items-center rounded-full border border-line bg-surface/80 px-5 text-sm text-paper transition-colors hover:border-paper/60 hover:bg-raise"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  if (parsed.provider === 'mp4') {
    return (
      <video
        ref={videoRef}
        className={cn('h-full w-full bg-black object-contain', className)}
        src={source.url}
        poster={poster}
        controls
        playsInline
        preload="metadata"
        controlsList="nodownload"
        aria-label={title}
        onError={() => setMp4Failed(true)}
      />
    )
  }

  const src =
    parsed.provider === 'youtube'
      ? youTubeEmbedUrl(parsed.id!, { autoplay: autoPlay })
      : vimeoEmbedUrl(parsed.id!, parsed.hash, { autoplay: autoPlay })

  return (
    <iframe
      className={cn('h-full w-full border-0 bg-black', className)}
      src={src}
      title={title}
      allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    />
  )
}
