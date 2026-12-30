import { Box, Clapperboard, Film, Image as ImageIcon, Scissors, Sparkles, BookOpen } from 'lucide-react'
import type { SiteData } from './types'

/**
 * ───────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR ALL CLIENT-SPECIFIC CONTENT — Sanskar Gholap
 * ───────────────────────────────────────────────────────────────────────────
 *  Components never hard-code client details; edit this file to update the site.
 *
 *  STILL MISSING FROM THE CLIENT (search this file for "TODO-CLIENT"):
 *    • Real showreel + videos    → showreel, longForm.projects, shortForm.projects
 *    • Social handles            → contact.socials
 *    • Live domain               → seo.siteUrl (needed for share previews + canonical URL)
 *
 *  ADDING A VIDEO — push one object into `longForm.projects` or `shortForm.projects`.
 *  Supported sources:
 *    { type: 'youtube', url: 'https://www.youtube.com/watch?v=VIDEO_ID' }
 *    { type: 'youtube', url: 'https://www.youtube.com/shorts/VIDEO_ID' }   // Shorts
 *    { type: 'youtube', url: 'https://youtu.be/VIDEO_ID' }
 *    { type: 'vimeo',   url: 'https://vimeo.com/VIDEO_ID' }               // add a `thumbnail`
 *    { type: 'mp4',     url: '/media/videos/my-edit.mp4' }                // add a `thumbnail`
 *    { type: 'drive',   url: 'https://drive.google.com/file/d/ID/view' }  // pair with `previewUrl`
 *
 *  Thumbnails live in /public/media/posters (or use any absolute URL).
 *  For production, host large MP4 files on a CDN / object storage and paste the URL here.
 *  When you replace a placeholder with real work, delete `isPlaceholder: true`
 *  so the "Sample" tag disappears.
 * ───────────────────────────────────────────────────────────────────────────
 */

export const siteData: SiteData = {
  brand: {
    name: 'Sanskar Gholap',
    editorName: 'Sanskar',
    role: 'Video Editor, Motion Graphics Artist and 3D Animator',
    tagline: 'Video editor, motion graphics artist and 3D animator.',
    logo: '/brand/sanskar-logo.png',
  },

  seo: {
    title: 'Sanskar Gholap — Video Editor, Motion Graphics & 3D Animator',
    description:
      'Sanskar Gholap is a video editor, motion graphics artist and 3D animator with 2+ years of experience and 70+ videos delivered. Reels, YouTube and long-form editing for creators and brands.',
    siteUrl: '', // TODO-CLIENT: e.g. 'https://sanskargholap.com' — required for share previews and canonical URL
    ogImage: '/og-image.jpg',
  },

  nav: [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    eyebrow: 'Video editor · Motion · 3D',
    // *word* renders in italic serif accent
    headline: ['Stories that move.', 'Visuals that *stay.*'],
    description:
      'I’m Sanskar Gholap, a video editor and 3D animator with 2+ years of experience and 70+ videos edited. I help creators and brands turn raw footage into engaging, high-impact content.',
    primaryCta: { label: 'View My Work', href: '#work' },
    secondaryCta: { label: 'Let’s Work Together', href: '#contact' },
    previewVideo: '/media/videos/Video_9-clip-clip.mp4',
  },

  // Figures supplied by the client.
  stats: {
    eyebrow: 'By the numbers',
    items: [
      { id: 'videos', value: '70+', label: 'Videos Delivered' },
      { id: 'creators', value: '10+', label: 'Creators Worked With' },
      { id: 'years', value: '2+', label: 'Years of Experience' },
      { id: 'views', value: '750K+', label: 'Views Generated' },
    ],
  },

  showreel: {
    eyebrow: 'Showreel',
    title: 'A few minutes of *motion.*',
    description: 'Featured highlight reel — hover to preview or click to watch the full video on Google Drive.',
    previewUrl: '/media/videos/Video_9-clip-clip.mp4',
    source: {
      type: 'drive',
      url: 'https://drive.google.com/file/d/14AsT17vPJJPNe_V5LWiHpzTp29b8xgXK/view?usp=drive_link',
    },
  },

  // TODO-CLIENT: every project below is SAMPLE art. Replace with real work.
  longForm: {
    eyebrow: '01 — Long form',
    title: 'Stories that *breathe.*',
    description: 'YouTube videos and long-form content, paced for the full runtime.',
    projects: [
      {
        id: 'long-01',
        title: 'Long-form edit',
        description: 'Long-form edit preview — click to watch the full video on Google Drive.',
        category: 'Commercial',
        previewUrl: '/media/videos/Video_8-clip.mp4',
        source: {
          type: 'drive',
          url: 'https://drive.google.com/file/d/1VPE3FJR7StPyXnxWSIU52DHmlmqkjmeb/view?usp=drive_link',
        },
      },
      {
        id: 'long-02',
        title: 'Long-form edit',
        description: 'Long-form edit preview — click to watch the full video on Google Drive.',
        category: 'YouTube',
        previewUrl: '/media/videos/Video_9-clip-clip.mp4',
        source: {
          type: 'drive',
          url: 'https://drive.google.com/file/d/14AsT17vPJJPNe_V5LWiHpzTp29b8xgXK/view?usp=drive_link',
        },
      },
    ],
  },

  shortForm: {
    eyebrow: '02 — Short form',
    title: 'Hooks that *land.*',
    description: 'Reels and Shorts — fast rhythm, clear captions, a hook in the first seconds.',
    projects: [
      {
        id: 'reel-05',
        title: 'Short-form edit',
        description: 'Short-form edit preview.',
        category: 'Short',
        format: 'long',
        previewUrl: '/media/videos/Video_2-clip-clip.mp4',
        source: {
          type: 'drive',
          url: 'https://drive.google.com/file/d/1w2pJNwvA7Bk4ebhkSNafT8AGVd3RH4--/view?usp=drive_link',
        },
      },
      {
        id: 'reel-06',
        title: 'Short-form edit',
        description: 'Short-form edit preview.',
        category: 'Short',
        format: 'long',
        previewUrl: '/media/videos/Video_3-clip.mp4',
        source: {
          type: 'drive',
          url: 'https://drive.google.com/file/d/1R3t13_I7MVZuJ9MGqVmBfWF6UKOmeEk5/view?usp=drive_link',
        },
      },
      {
        id: 'reel-07',
        title: 'Short-form edit',
        description: 'Short-form edit preview.',
        category: 'Short',
        format: 'long',
        previewUrl: '/media/videos/Video_7-clip.mp4',
        source: {
          type: 'drive',
          url: 'https://drive.google.com/file/d/1KI8Fk-pRMpDwkVSJc4YuCEtXmdJQa2C8/view?usp=drive_link',
        },
      },
      {
        id: 'reel-01',
        title: 'Reel',
        description: 'Short-form edit preview.',
        category: 'Reel',
        previewUrl: '/media/videos/Video_1-clip.mp4',
        source: {
          type: 'drive',
          url: 'https://drive.google.com/file/d/1BkqO4qxazrOU_iJGeGh_7DrBler_ncF0/view?usp=drive_link',
        },
      },
      {
        id: 'reel-02',
        title: 'Reel',
        description: 'Short-form edit preview.',
        category: 'Short',
        previewUrl: '/media/videos/Video_4-clip.mp4',
        source: {
          type: 'drive',
          url: 'https://drive.google.com/file/d/1kMMewtFJ7op1I4hY-1z41JhXJ4Et2oHn/view?usp=drive_link',
        },
      },
      {
        id: 'reel-03',
        title: 'Reel',
        description: 'Short-form edit preview.',
        category: 'Promo',
        previewUrl: '/media/videos/Video_5-clip.mp4',
        source: {
          type: 'drive',
          url: 'https://drive.google.com/file/d/16Cc0OfPbf75hZjrRYGA_CyDAMEAonD6t/view?usp=drive_link',
        },
      },
      {
        id: 'reel-04',
        title: 'Reel',
        description: 'Short-form edit preview.',
        category: 'Motion',
        previewUrl: '/media/videos/Video_6-clip.mp4',
        source: {
          type: 'drive',
          url: 'https://drive.google.com/file/d/1HW84EWa_mWkK_Icp2Pq3Jj1isBgE1uHO/view?usp=drive_link',
        },
      },
    ],
  },

  creators: {
    eyebrow: '03 — Collaborations',
    title: 'Creators I’ve *Worked With*',
    description: 'A selection of the 10+ creators I’ve worked with.',
    items: [
      { id: 'shreeman-legend', name: 'Shreeman Legend', photo: '/media/images/shreeman-legend.jpg' },
      { id: 'mani-meow', name: 'Mani Meow', photo: '/media/images/mani-meow.jpg' },
      { id: 'sandesh-maske', name: 'Sandesh Maske', photo: '/media/images/sandesh-maske.jpg' },
    ],
  },

  services: {
    eyebrow: '04 — Services',
    title: 'What I *do.*',
    description: 'Four ways I help creators and brands make content people finish and remember.',
    items: [
      {
        id: 'editing',
        title: 'Video Editing',
        description: 'Reels, YouTube videos and long-form content.',
        icon: Film,
      },
      {
        id: 'motion',
        title: 'Motion Graphics',
        description: 'Dynamic graphics, transitions and visual effects.',
        icon: Sparkles,
      },
      {
        id: '3d',
        title: '3D Animation',
        description: 'Creative 3D visuals and animation.',
        icon: Box,
      },
      {
        id: 'story',
        title: 'Content Storytelling',
        description: 'Engaging edits designed to hold viewer attention.',
        icon: BookOpen,
      },
    ],
  },

  // `category` describes what the software is for — it is not a proficiency claim.
  // Official logo files for Premiere Pro, CapCut and Canva go in /public/brand/tools (see README.txt there).
  tools: {
    eyebrow: '05 — Toolkit',
    title: 'Tools & *software.*',
    description: 'The software I work in.',
    items: [
      { id: 'premiere', name: 'Adobe Premiere Pro', category: 'Video editing', icon: Clapperboard, logoSrc: '/brand/tools/premiere-pro.svg' },
      { id: 'capcut', name: 'CapCut', category: 'Video editing', icon: Scissors, logoSrc: '/brand/tools/capcut.svg' },
      { id: 'canva', name: 'Canva', category: 'Image editing & graphics', icon: ImageIcon, logoSrc: '/brand/tools/canva.svg' },
      {
        id: 'blender',
        name: 'Blender',
        category: '3D modelling & animation',
        icon: Box,
        logoPath:
          'M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.424 3.424 0 0 1 2.212-.79c.85 0 1.631.3 2.211.79.592.5.983 1.206 1.028 2.005.045.823-.285 1.586-.865 2.153a3.389 3.389 0 0 1-2.374.938 3.393 3.393 0 0 1-2.376-.938c-.58-.567-.91-1.33-.865-2.152M7.35 14.831c.006.314.106.922.256 1.398a7.372 7.372 0 0 0 1.593 2.757 8.227 8.227 0 0 0 2.787 2.001 8.947 8.947 0 0 0 3.66.76 8.964 8.964 0 0 0 3.657-.772 8.285 8.285 0 0 0 2.785-2.01 7.428 7.428 0 0 0 1.592-2.762 6.964 6.964 0 0 0 .25-3.074 7.123 7.123 0 0 0-1.016-2.779 7.764 7.764 0 0 0-1.852-2.043h.002L13.566 2.55l-.02-.015c-.492-.378-1.319-.376-1.86.002-.547.382-.609 1.015-.123 1.415l-.001.001 3.126 2.543-9.53.01h-.013c-.788.001-1.545.518-1.695 1.172-.154.665.38 1.217 1.2 1.22V8.9l4.83-.01-8.62 6.617-.034.025c-.813.622-1.075 1.658-.563 2.313.52.667 1.625.668 2.447.004L7.414 14s-.069.52-.063.831zm12.09 1.741c-.97.988-2.326 1.548-3.795 1.55-1.47.004-2.827-.552-3.797-1.538a4.51 4.51 0 0 1-1.036-1.622 4.282 4.282 0 0 1 .282-3.519 4.702 4.702 0 0 1 1.153-1.371c.942-.768 2.141-1.183 3.396-1.185 1.256-.002 2.455.41 3.398 1.175.48.391.87.854 1.152 1.367a4.28 4.28 0 0 1 .522 1.706 4.236 4.236 0 0 1-.239 1.811 4.54 4.54 0 0 1-1.035 1.626',
      },
    ],
  },

  // TODO-CLIENT: confirm these steps match how Sanskar actually works.
  workflow: {
    eyebrow: '06 — Process',
    title: 'From raw footage to *final cut.*',
    description: 'A simple, predictable workflow so you always know what happens next.',
    steps: [
      {
        id: 'discuss',
        title: 'Project discussion',
        description: 'We align on goals, audience, references and deadline.',
      },
      {
        id: 'footage',
        title: 'Footage & requirements',
        description: 'You share the raw footage, references and any brand assets.',
      },
      {
        id: 'edit',
        title: 'Editing & creative direction',
        description: 'I build the first cut — story, pacing, graphics and sound.',
      },
      {
        id: 'revisions',
        title: 'Revisions',
        description: 'You review and send feedback. I refine until it is right.',
      },
      {
        id: 'delivery',
        title: 'Final delivery',
        description: 'Export-ready files in the formats and sizes you need.',
      },
    ],
  },

  about: {
    eyebrow: '07 — About',
    title: 'Hi, I’m *Sanskar.*',
    photo: '/media/images/sanskar-gholap.jpg',
    photoPosition: '50% 35%',
    photoAlt: 'Portrait of Sanskar Gholap',
    photoCaption: 'Sanskar Gholap — Video Editor & 3D Animator',
    intro: [
      'I’m Sanskar Gholap, a video editor, motion graphics artist and 3D animator with 2+ years of experience and 70+ videos delivered.',
      'From scroll-stopping Reels to YouTube videos, I combine storytelling, motion graphics and creative editing to make every second count.',
    ],
    philosophy:
      'My goal is to create visuals that capture attention, boost engagement and leave a lasting impression.',
    experience: '2+ years · 70+ videos · 10+ creators',
    skills: [
      'Reels & short-form edits',
      'YouTube & long-form content',
      'Motion graphics & transitions',
      '3D visuals & animation',
      'Content storytelling',
    ],
  },

  /**
   * No testimonials have been supplied, so this section is hidden (it renders nothing while `items` is empty).
   * Add only genuine, permitted client quotes: { id, name, role, quote }.
   */
  testimonials: {
    eyebrow: '08 — Kind words',
    title: 'What clients *say.*',
    description: '',
    items: [],
  },

  /** OPTIONAL BLOCKS — hidden by default. Set `enabled: true` and replace the placeholders with real information. */
  optional: {
    pricing: {
      enabled: false,
      eyebrow: 'Pricing',
      title: 'Simple *pricing.*',
      description: 'Placeholder tiers. Replace names, prices and features with the real offer.',
      plans: [
        { id: 'p1', name: '[Plan one]', price: '[$00]', unit: '/ project', description: '[Short description]', features: ['[Feature]', '[Feature]', '[Feature]'] },
        { id: 'p2', name: '[Plan two]', price: '[$000]', unit: '/ project', description: '[Short description]', features: ['[Feature]', '[Feature]', '[Feature]', '[Feature]'], highlighted: true },
        { id: 'p3', name: '[Plan three]', price: '[$000]', unit: '/ project', description: '[Short description]', features: ['[Feature]', '[Feature]', '[Feature]', '[Feature]', '[Feature]'] },
      ],
    },
    faq: {
      enabled: false,
      eyebrow: 'FAQ',
      title: 'Common *questions.*',
      items: [
        { id: 'f1', question: '[Question about turnaround?]', answer: '[Answer.]' },
        { id: 'f2', question: '[Question about revisions?]', answer: '[Answer.]' },
        { id: 'f3', question: '[Question about what you need to start?]', answer: '[Answer.]' },
      ],
    },
  },

  contact: {
    eyebrow: '08 — Contact',
    headline: ['Have footage?', 'Let’s *cut* it.'],
    description: 'Tell me about your project, format and deadline — I’ll get back to you.',
    email: 'sanskargholap97@gmail.com',
    phone: { display: '9730643150', tel: '+919730643150' },
    whatsappNumber: '919730643150',
    whatsappMessage: '', // optional prefilled text; empty = plain https://wa.me/919730643150
    socials: [], // TODO-CLIENT: e.g. { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/…' }
    cta: { label: 'Message on WhatsApp' },
  },

  footer: { note: 'All rights reserved.' },
}
