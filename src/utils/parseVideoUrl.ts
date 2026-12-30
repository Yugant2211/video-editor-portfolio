import type { VideoSource } from '@/data/types'

export interface ParsedVideo {
  provider: 'youtube' | 'vimeo' | 'mp4' | 'drive'
  /** Provider video ID (YouTube / Vimeo / Drive). Undefined for MP4. */
  id?: string
  /** Vimeo unlisted-video hash, if present in the URL. */
  hash?: string
  /** True when a YouTube URL is a /shorts/ link. Useful for choosing 9:16 layout. */
  isShort?: boolean
  /** Original URL — for MP4 this is the file URL; otherwise a "watch on provider" link. */
  watchUrl: string
}

const YT_ID = /^[\w-]{11}$/

function tryUrl(raw: string): URL | null {
  try {
    return new URL(raw, typeof window !== 'undefined' ? window.location.origin : 'http://localhost')
  } catch {
    return null
  }
}

export function parseYouTube(raw: string): { id: string; isShort: boolean } | null {
  const url = tryUrl(raw)
  if (!url) return null
  const host = url.hostname.replace(/^www\.|^m\./, '')

  if (host === 'youtu.be') {
    const id = url.pathname.split('/').filter(Boolean)[0]
    return id && YT_ID.test(id) ? { id, isShort: false } : null
  }
  if (host === 'youtube.com' || host === 'youtube-nocookie.com' || host === 'music.youtube.com') {
    const parts = url.pathname.split('/').filter(Boolean)
    if (parts[0] === 'watch') {
      const id = url.searchParams.get('v')
      return id && YT_ID.test(id) ? { id, isShort: false } : null
    }
    if (['shorts', 'embed', 'live', 'v'].includes(parts[0]) && parts[1] && YT_ID.test(parts[1])) {
      return { id: parts[1], isShort: parts[0] === 'shorts' }
    }
  }
  return null
}

export function parseVimeo(raw: string): { id: string; hash?: string } | null {
  const url = tryUrl(raw)
  if (!url) return null
  const host = url.hostname.replace(/^www\./, '')
  if (host !== 'vimeo.com' && host !== 'player.vimeo.com') return null
  const parts = url.pathname.split('/').filter(Boolean)
  // player.vimeo.com/video/ID  |  vimeo.com/ID  |  vimeo.com/ID/HASH
  const idx = parts[0] === 'video' ? 1 : 0
  const id = parts[idx]
  if (!id || !/^\d+$/.test(id)) return null
  const pathHash = parts[idx + 1] && /^[a-f0-9]+$/i.test(parts[idx + 1]) ? parts[idx + 1] : undefined
  return { id, hash: url.searchParams.get('h') ?? pathHash ?? undefined }
}

export function parseDrive(raw: string): { id?: string; watchUrl: string } | null {
  const url = tryUrl(raw)
  if (!url) return null
  const host = url.hostname.replace(/^www\./, '')
  if (host !== 'drive.google.com' && host !== 'docs.google.com') return null
  const fileMatch = url.pathname.match(/\/file\/d\/([^/]+)/)
  const id = fileMatch?.[1] ?? url.searchParams.get('id') ?? undefined
  return {
    id,
    watchUrl: id ? `https://drive.google.com/file/d/${id}/view` : url.toString(),
  }
}

/** Returns null when the URL is not valid for the declared source type. */
export function parseVideo(source: VideoSource): ParsedVideo | null {
  switch (source.type) {
    case 'youtube': {
      const yt = parseYouTube(source.url)
      return yt
        ? {
            provider: 'youtube',
            id: yt.id,
            isShort: yt.isShort,
            watchUrl: `https://www.youtube.com/watch?v=${yt.id}`,
          }
        : null
    }
    case 'vimeo': {
      const v = parseVimeo(source.url)
      return v
        ? { provider: 'vimeo', id: v.id, hash: v.hash, watchUrl: `https://vimeo.com/${v.id}` }
        : null
    }
    case 'mp4':
      return source.url ? { provider: 'mp4', watchUrl: source.url } : null
    case 'drive': {
      const d = parseDrive(source.url)
      return d ? { provider: 'drive', id: d.id, watchUrl: d.watchUrl } : null
    }
  }
}

export function youTubeEmbedUrl(id: string, opts: { autoplay?: boolean } = {}): string {
  const p = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
    ...(opts.autoplay ? { autoplay: '1' } : {}),
  })
  return `https://www.youtube-nocookie.com/embed/${id}?${p.toString()}`
}

export function vimeoEmbedUrl(id: string, hash?: string, opts: { autoplay?: boolean } = {}): string {
  const p = new URLSearchParams({
    dnt: '1',
    playsinline: '1',
    ...(opts.autoplay ? { autoplay: '1' } : {}),
    ...(hash ? { h: hash } : {}),
  })
  return `https://player.vimeo.com/video/${id}?${p.toString()}`
}

/** YouTube thumbnails are available without an API. Vimeo's are not — supply `thumbnail` in data. */
export function youTubeThumbnails(id: string): { best: string; fallback: string } {
  return {
    best: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
    fallback: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  }
}
