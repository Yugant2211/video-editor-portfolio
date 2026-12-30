import { Film } from 'lucide-react'
import { useState } from 'react'
import type { VideoSource } from '@/data/types'
import { parseVideo, youTubeThumbnails } from '@/utils/parseVideoUrl'
import { cn } from '@/utils/cn'

interface ThumbnailProps {
  source: VideoSource
  /** Custom thumbnail from data. Wins over provider thumbnails. */
  src?: string
  /** Optional local MP4 clip URL used as a frame fallback when no custom thumbnail is supplied. */
  previewUrl?: string
  alt: string
  className?: string
  /** Width/height hints so the browser can reserve space (prevents layout shift). */
  width: number
  height: number
  eager?: boolean
}

/**
 * Resolves a thumbnail for any source type:
 *   1. custom `src` from data
 *   2. YouTube's own thumbnail (maxres → hq fallback)
 *   3. first frame of an MP4 clip (`previewUrl` or `mp4` source) when no poster image is set
 *   4. a neutral placeholder when nothing is available (e.g. Vimeo without a custom thumbnail)
 */
export function Thumbnail({ source, src, previewUrl, alt, className, width, height, eager }: ThumbnailProps) {
  const parsed = parseVideo(source)
  const yt = parsed?.provider === 'youtube' && parsed.id ? youTubeThumbnails(parsed.id) : null
  const mp4Fallback = !src && !yt ? (previewUrl ?? (source.type === 'mp4' ? source.url : undefined)) : undefined
  const initial = src ?? yt?.best
  const [current, setCurrent] = useState<string | undefined>(initial)
  const [failed, setFailed] = useState(false)

  const fallbackOrFail = () => {
    if (yt && current === yt.best) setCurrent(yt.fallback)
    else setFailed(true)
  }

  if (mp4Fallback && !failed) {
    return (
      <video
        src={`${mp4Fallback}#t=0.1`}
        muted
        playsInline
        preload="metadata"
        aria-label={alt}
        onError={() => setFailed(true)}
        className={cn('object-cover', className)}
      />
    )
  }

  if (!current || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn('grid place-items-center bg-gradient-to-br from-raise to-surface text-mute', className)}
      >
        <Film aria-hidden className="size-8 opacity-60" />
      </div>
    )
  }

  return (
    <img
      src={current}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={fallbackOrFail}
      onLoad={(e) => {
        // YouTube serves a tiny grey 120×90 image (not a 404 status the browser treats as an error)
        // when maxresdefault doesn't exist. Detect it and fall back.
        if (yt && current === yt.best && e.currentTarget.naturalWidth <= 120) setCurrent(yt.fallback)
      }}
      className={cn('object-cover', className)}
    />
  )
}
