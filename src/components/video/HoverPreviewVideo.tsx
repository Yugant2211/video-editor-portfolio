import { useEffect, useState } from 'react'
import { useCanHover } from '@/hooks/useMediaQuery'
import { cn } from '@/utils/cn'

interface HoverPreviewVideoProps {
  /** Local or CDN MP4 clip URL to play muted on hover/focus. */
  src?: string
  /** True while the parent card is hovered or focused. */
  active: boolean
  /** Reports whether the preview video is actively playing and visible. */
  onReadyChange?: (ready: boolean) => void
  className?: string
}

/**
 * Lazy muted looping hover preview for MP4 clips.
 * Mounts the <video> element only while hovered/focused so nothing is downloaded up front.
 */
export function HoverPreviewVideo({ src, active, onReadyChange, className }: HoverPreviewVideoProps) {
  const canHover = useCanHover()
  const [readyUrl, setReadyUrl] = useState<string | null>(null)
  const show = canHover && active && Boolean(src)
  const ready = show && readyUrl === src

  useEffect(() => {
    onReadyChange?.(ready)
  }, [onReadyChange, ready])

  if (!show || !src) return null

  return (
    <video
      src={src}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setReadyUrl(src)}
      className={cn(
        'absolute inset-0 size-full object-cover transition-opacity duration-300',
        ready ? 'opacity-100' : 'opacity-0',
        className,
      )}
    />
  )
}
