import type { LucideIcon } from 'lucide-react'

/** How a video is delivered. Each type is handled differently by <VideoPlayer />. */
export type VideoSource =
  | { type: 'youtube'; url: string }
  | { type: 'vimeo'; url: string }
  | { type: 'mp4'; url: string }
  | { type: 'drive'; url: string }

export type VideoFormat = 'long' | 'short'

export interface VideoProject {
  id: string
  title: string
  description: string
  /** e.g. "YouTube", "Podcast", "Reel" */
  category: string
  /** Optional display template override ('long' = 16:9 card, 'short' = 9:16 card). */
  format?: VideoFormat
  /** Display only, e.g. "06:12". Optional. */
  duration?: string
  /**
   * Thumbnail / poster image. Strongly recommended for Vimeo and Drive.
   * YouTube falls back to its own thumbnail, and MP4/previewUrl can show a frame fallback.
   */
  thumbnail?: string
  /** Optional lightweight local MP4 clip shown on hover (e.g. when full video is on Google Drive). */
  previewUrl?: string
  source: VideoSource
  /** Marks sample content. Shows a visible "Sample" tag. Remove when using real work. */
  isPlaceholder?: boolean
}

export interface Service {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

export interface Tool {
  id: string
  name: string
  /** What the software is for (not a proficiency claim). */
  category: string
  /** Generic fallback icon, used when no official logo path is supplied. */
  icon: LucideIcon
  /** Optional official logo as a single SVG path in a 24×24 viewBox (e.g. from Simple Icons). */
  logoPath?: string
  /** Optional official logo file. Falls back to `icon` if the file is missing. */
  logoSrc?: string
}

export interface Creator {
  id: string
  name: string
  photo: string
}

export interface WorkflowStep {
  id: string
  title: string
  description: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  quote: string
  /** Sample entries show a "Sample" tag. Remove the flag only for genuine, permitted quotes. */
  isPlaceholder?: boolean
}

export interface PricingPlan {
  id: string
  name: string
  price: string
  unit?: string
  description: string
  features: string[]
  highlighted?: boolean
}

export interface Stat {
  id: string
  /** e.g. "70+", "750K+". The leading number counts up when scrolled into view. */
  value: string
  label: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface SocialLink {
  id: 'instagram' | 'youtube' | 'linkedin' | 'x' | 'vimeo' | 'behance'
  label: string
  url: string
}

export interface SiteData {
  brand: {
    /** Full name — shown in the navbar wordmark, footer and structured data */
    name: string
    /** Short form used in copy: "Hi, I'm …" */
    editorName: string
    /** Job title(s) — used in SEO structured data */
    role: string
    tagline: string
    /** Optional replacement logo image path. When omitted the built-in SG monogram is used. */
    logo?: string
  }
  seo: {
    title: string
    description: string
    /** Public site URL (no trailing slash), e.g. "https://sanskargholap.com". Needed for share previews + canonical. */
    siteUrl: string
    /** Path (e.g. "/og-image.jpg") or absolute URL of the 1200×630 share image */
    ogImage: string
  }
  nav: { label: string; href: string }[]
  hero: {
    eyebrow: string
    /** Lines of the headline. Wrap the accent word in *asterisks* to set it in italic serif. */
    headline: string[]
    description: string
    primaryCta: { label: string; href: string }
    secondaryCta: { label: string; href: string }
    /** Looping muted preview shown in the hero frame */
    previewVideo: string
    previewPoster?: string
    /** True while the preview is sample footage. Shows a visible "Sample" tag. */
    previewIsPlaceholder?: boolean
  }
  stats: { eyebrow: string; items: Stat[] }
  showreel: {
    eyebrow: string
    title: string
    description: string
    thumbnail?: string
    previewUrl?: string
    source: VideoSource
    isPlaceholder?: boolean
  }
  longForm: { eyebrow: string; title: string; description: string; projects: VideoProject[] }
  shortForm: { eyebrow: string; title: string; description: string; projects: VideoProject[] }
  creators: { eyebrow: string; title: string; description: string; items: Creator[] }
  services: { eyebrow: string; title: string; description: string; items: Service[] }
  tools: { eyebrow: string; title: string; description: string; items: Tool[] }
  workflow: { eyebrow: string; title: string; description: string; steps: WorkflowStep[] }
  about: {
    eyebrow: string
    title: string
    /** Portrait image path. Leave undefined to show the labelled placeholder frame. */
    photo?: string
    photoAlt: string
    /** CSS object-position for the portrait crop, e.g. "50% 20%" */
    photoPosition?: string
    /** Small caption printed on the portrait frame */
    photoCaption: string
    intro: string[]
    philosophy: string
    experience: string
    skills: string[]
  }
  /** Hidden automatically while `items` is empty. Only add genuine, permitted client quotes. */
  testimonials: { eyebrow: string; title: string; description: string; items: Testimonial[] }
  /** Optional blocks. Each renders only when `enabled` is true. */
  optional: {
    pricing: {
      enabled: boolean
      eyebrow: string
      title: string
      description: string
      plans: PricingPlan[]
    }
    faq: { enabled: boolean; eyebrow: string; title: string; items: FaqItem[] }
  }
  contact: {
    eyebrow: string
    headline: string[]
    description: string
    email: string
    phone: {
      /** Shown on the page */
      display: string
      /** Dial string for the tel: link, with country code */
      tel: string
    }
    /** Digits only with country code, e.g. 919730643150 */
    whatsappNumber: string
    /** Optional prefilled WhatsApp message. Leave empty for a plain wa.me link. */
    whatsappMessage: string
    socials: SocialLink[]
    cta: { label: string }
  }
  footer: { note: string }
}
