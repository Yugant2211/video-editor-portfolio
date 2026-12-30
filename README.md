# 1ST PAID CLIENT — Video Editor Portfolio

Cinematic dark-theme portfolio. React 19 + Vite + TypeScript + Tailwind v4 + Framer Motion + Lucide.

## Run

```bash
npm install
npm run dev        # local dev
npm run build      # type-check + production build to dist/
npm run lint       # oxlint
npx vite preview   # serve the build
```

## Where to edit content

Everything client-specific lives in **`src/data/siteData.ts`** (name, stats, creators, services, tools,
about, contact, projects). Search for `TODO-CLIENT` to find items awaiting real assets.

## Adding real videos

Replace entries in `longForm.projects`, `shortForm.projects` and `showreel` with real URLs and set
`isPlaceholder: false` (this removes the "Sample" tags). Supported: YouTube (watch, youtu.be, shorts, embed),
Vimeo, and direct `.mp4`. Put your own thumbnails in `public/media/posters/`.

## Brand files (`public/brand/`)

- `sg-mark.svg` — icon-only SG monogram on a charcoal badge (avatar / favicon)
- `sg-mark-transparent.svg` — mark without background
- `sg-watermark-white.svg` — single-colour watermark for video overlays
- `sg-logo-horizontal.svg` / `sg-logo-horizontal-dark-text.svg` — mark + full name (text outlined)
- `sg-profile-1024.png` — social profile picture

Source geometry: `src/components/brand/sgGeometry.ts`, rendered by `SGMark.tsx`.

## Deploy (Vercel)

Framework preset **Vite**, build `npm run build`, output `dist`. `vercel.json` sets cache headers.
Set env var `VITE_SITE_URL` (e.g. `https://yourdomain.com`, no trailing slash) so canonical / Open Graph
image URLs are absolute, and set `seo.siteUrl` in `siteData.ts`.

## Still needed from the client

- Real portrait photo (About) · real video links and thumbnails · social profile URLs
- Final domain · confirmation of the Process steps wording · approved creator logos (optional)
- Testimonials, pricing and FAQ stay hidden until genuine content is supplied
