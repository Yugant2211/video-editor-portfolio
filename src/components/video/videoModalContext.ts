import { createContext, useContext } from 'react'
import type { VideoSource } from '@/data/types'

export interface ModalVideo {
  source: VideoSource
  title: string
  poster?: string
  previewUrl?: string
  orientation: 'landscape' | 'portrait'
  /** Shown as a chip in the modal header */
  category?: string
  /** Shows a visible "Sample" tag so placeholder footage is never mistaken for real work */
  isPlaceholder?: boolean
}

export interface VideoModalContextValue {
  /** Open a video. Pass `playlist` (same gallery) to enable Prev/Next + arrow keys. */
  open: (video: ModalVideo, playlist?: ModalVideo[]) => void
  close: () => void
}

export const VideoModalContext = createContext<VideoModalContextValue | null>(null)

export function useVideoModal(): VideoModalContextValue {
  const ctx = useContext(VideoModalContext)
  if (!ctx) throw new Error('useVideoModal must be used inside <VideoModalProvider>')
  return ctx
}
