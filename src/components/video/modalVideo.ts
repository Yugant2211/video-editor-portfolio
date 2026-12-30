import type { VideoProject } from '@/data/types'
import type { ModalVideo } from './videoModalContext'

export function toModalVideo(p: VideoProject, orientation: ModalVideo['orientation']): ModalVideo {
  const resolvedOrientation =
    p.format === 'long' ? 'landscape' : p.format === 'short' ? 'portrait' : orientation

  return {
    source: p.source,
    title: p.title,
    poster: p.thumbnail,
    previewUrl: p.previewUrl,
    orientation: resolvedOrientation,
    category: p.category,
    isPlaceholder: p.isPlaceholder,
  }
}
