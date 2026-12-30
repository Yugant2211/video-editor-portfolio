import { motion, useReducedMotion } from 'framer-motion'
import { Play } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SampleTag } from '@/components/ui/SampleTag'
import { useVideoModal } from '@/components/video/videoModalContext'
import { siteData } from '@/data/siteData'
import { AccentText } from '@/utils/AccentText'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const { hero } = siteData

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100dvh] items-center overflow-hidden pb-16 pt-28 sm:pt-32"
    >
      {/* Single restrained ember glow — the only decorative element */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-1/4 top-1/4 size-[60rem] rounded-full bg-ember/[0.07] blur-[140px]"
      />
      {/* Fades the glow out so it never ends in a hard edge at the section boundary */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink"
      />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Text first on every screen size, so the headline is always above the fold */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease }}
            className="eyebrow flex items-center gap-3"
          >
            <span aria-hidden className="h-px w-8 bg-ember" />
            {hero.eyebrow}
          </motion.p>

          <h1
            id="hero-heading"
            className="display mt-6 text-[3.25rem] sm:text-7xl lg:text-[4.75rem] xl:text-[6rem]"
          >
            {hero.headline.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={{ y: reduce ? 0 : '105%', opacity: reduce ? 0 : 1 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.5 + i * 0.12, ease }}
                >
                  <AccentText text={line} />
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease }}
            className="mt-7 max-w-lg text-pretty text-base leading-relaxed text-mute sm:text-lg"
          >
            {hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button href={hero.primaryCta.href} size="lg" arrow className="w-full sm:w-auto">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="ghost" size="lg" className="w-full sm:w-auto">
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.5, ease }}
          className="mx-auto w-full max-w-xl lg:col-span-5 lg:max-w-none"
        >
          <HeroPreview />
        </motion.div>
      </div>
    </section>
  )
}

/**
 * Framed, muted, looping preview. Clicking it opens the showreel with sound.
 * Falls back to the poster under reduced motion. Sample footage is visibly tagged.
 */
function HeroPreview() {
  const reduce = useReducedMotion()
  const { open } = useVideoModal()
  const { hero, showreel } = siteData

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() =>
          open({
            source: showreel.source,
            title: 'Showreel',
            poster: showreel.thumbnail,
            previewUrl: showreel.previewUrl,
            orientation: 'landscape',
            category: 'Showreel',
            isPlaceholder: showreel.isPlaceholder,
          })
        }
        aria-label="Play showreel with sound"
        className="group/play group relative block aspect-video w-full overflow-hidden rounded-[var(--radius-card)] bg-surface ring-1 ring-line transition-shadow duration-500 hover:ring-paper/30"
      >
        {reduce ? (
          hero.previewPoster ? (
            <img
              src={hero.previewPoster}
              alt=""
              width={1280}
              height={720}
              className="size-full object-cover"
            />
          ) : (
            <video
              src={`${hero.previewVideo}#t=0.1`}
              muted
              playsInline
              preload="metadata"
              aria-hidden
              tabIndex={-1}
              className="size-full object-cover"
            />
          )
        ) : (
          <video
            className="size-full object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.03]"
            src={hero.previewVideo}
            poster={hero.previewPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
            tabIndex={-1}
          />
        )}
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/10" />
        {hero.previewIsPlaceholder && (
          <span className="absolute left-3 top-3 sm:left-4 sm:top-4">
            <SampleTag label="Sample preview" />
          </span>
        )}
        <span className="absolute bottom-3 right-3 inline-flex h-10 items-center gap-2 rounded-full bg-ember pl-3 pr-4 text-sm font-medium text-ink transition-colors duration-300 group-hover:bg-paper sm:bottom-4 sm:right-4">
          <Play aria-hidden className="size-4 fill-current" />
          Play showreel
        </span>
      </button>

      {/* Timeline strip — a small nod to the editing UI */}
      <div aria-hidden className="mt-3 flex items-center gap-3">
        <span className="eyebrow tabular-nums">00:00:00:00</span>
        <div className="relative h-px flex-1 bg-line">
          <motion.span
            className="absolute -top-[3px] size-[7px] rounded-full bg-ember"
            initial={{ left: '0%' }}
            animate={reduce ? { left: '0%' } : { left: ['0%', '100%'] }}
            transition={{ duration: 8, ease: 'linear', repeat: Infinity }}
          />
        </div>
        <span className="eyebrow">Preview</span>
      </div>
    </div>
  )
}
