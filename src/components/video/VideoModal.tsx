import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Chip } from '@/components/ui/Chip'
import { SampleTag } from '@/components/ui/SampleTag'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { cn } from '@/utils/cn'
import { VideoPlayer } from './VideoPlayer'
import { VideoModalContext, type ModalVideo } from './videoModalContext'

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, video[controls], iframe, [tabindex]:not([tabindex="-1"])'

interface ModalState {
  items: ModalVideo[]
  index: number
}

export function VideoModalProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ModalState | null>(null)
  const returnFocusTo = useRef<HTMLElement | null>(null)

  const open = useCallback((video: ModalVideo, playlist?: ModalVideo[]) => {
    returnFocusTo.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const items = playlist && playlist.length > 0 ? playlist : [video]
    const found = items.findIndex((v) => v.source.url === video.source.url)
    setState({ items, index: found >= 0 ? found : 0 })
  }, [])
  const close = useCallback(() => setState(null), [])
  const step = useCallback((dir: 1 | -1) => {
    setState((s) => (s ? { ...s, index: (s.index + dir + s.items.length) % s.items.length } : s))
  }, [])

  const value = useMemo(() => ({ open, close }), [open, close])

  return (
    <VideoModalContext.Provider value={value}>
      {children}
      <AnimatePresence
        onExitComplete={() => {
          returnFocusTo.current?.focus({ preventScroll: true })
          returnFocusTo.current = null
        }}
      >
        {state && <ModalDialog key="video-dialog" state={state} onClose={close} onStep={step} />}
      </AnimatePresence>
    </VideoModalContext.Provider>
  )
}

function ModalDialog({
  state,
  onClose,
  onStep,
}: {
  state: ModalState
  onClose: () => void
  onStep: (dir: 1 | -1) => void
}) {
  const reduce = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const video = state.items[state.index]
  const portrait = video.orientation === 'portrait'
  const many = state.items.length > 1

  useLockBodyScroll(true)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  // Esc to close, ← / → to browse the gallery, Tab focus trap.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (many && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        // Leave arrows alone while the native player has focus (they seek).
        const tag = (document.activeElement as HTMLElement | null)?.tagName
        if (tag === 'VIDEO' || tag === 'IFRAME') return
        e.preventDefault()
        onStep(e.key === 'ArrowRight' ? 1 : -1)
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (n) => !n.hasAttribute('disabled') && n.offsetParent !== null,
      )
      if (!nodes.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      const active = document.activeElement
      if (e.shiftKey && (active === first || !dialogRef.current.contains(active))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (active === last || !dialogRef.current.contains(active))) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, onStep, many])

  const navBtn =
    'inline-flex h-11 min-w-11 items-center justify-center gap-1 rounded-full border border-line bg-surface px-3 text-sm text-paper transition-colors hover:border-paper/60 hover:bg-raise'

  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.01 : 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 bg-ink/92 backdrop-blur-sm" onClick={onClose} aria-hidden data-testid="modal-backdrop" />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Video: ${video.title}`}
        className="relative z-10 flex max-h-full w-full flex-col items-center"
        initial={{ opacity: 0, scale: reduce ? 1 : 0.96, y: reduce ? 0 : 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: reduce ? 1 : 0.98, y: reduce ? 0 : 8 }}
        transition={{ duration: reduce ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Header: what am I watching? */}
        <div
          className={cn(
            'mb-3 flex w-full items-center justify-between gap-3',
            portrait ? 'max-w-[min(100%,28rem)]' : 'max-w-[min(100%,72rem)]',
          )}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            {video.category && <Chip tone="solid" className="hidden shrink-0 border border-line sm:inline-flex">{video.category}</Chip>}
            {video.isPlaceholder && <SampleTag />}
            <p className="truncate text-sm text-paper/85">{video.title}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface text-paper transition-colors hover:border-paper/60 hover:bg-raise"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>

        {/* Player. Height budget leaves room for header + footer on short screens. */}
        <div
          className={cn(
            'overflow-hidden rounded-[var(--radius-card)] bg-black ring-1 ring-line',
            portrait
              ? 'aspect-[9/16] w-[min(100%,calc((100dvh-10.5rem)*9/16),28rem)]'
              : 'aspect-video w-[min(100%,72rem,calc((100dvh-10.5rem)*16/9))]',
          )}
        >
          <motion.div
            key={video.source.url}
            className="size-full"
            initial={{ opacity: reduce ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <VideoPlayer
              source={video.source}
              title={video.title}
              poster={video.poster}
              previewUrl={video.previewUrl}
              onCancel={onClose}
            />
          </motion.div>
        </div>

        {/* Footer: browse within the same gallery */}
        {many && (
          <div
            className={cn(
              'mt-3 flex w-full items-center justify-between gap-3',
              portrait ? 'max-w-[min(100%,28rem)]' : 'max-w-[min(100%,72rem)]',
            )}
          >
            <button type="button" onClick={() => onStep(-1)} aria-label="Previous video" className={navBtn}>
              <ChevronLeft aria-hidden className="size-5" />
              <span className="hidden sm:inline">Prev</span>
            </button>
            <p className="eyebrow tabular-nums" aria-live="polite">
              {String(state.index + 1).padStart(2, '0')} / {String(state.items.length).padStart(2, '0')}
            </p>
            <button type="button" onClick={() => onStep(1)} aria-label="Next video" className={navBtn}>
              <span className="hidden sm:inline">Next</span>
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
