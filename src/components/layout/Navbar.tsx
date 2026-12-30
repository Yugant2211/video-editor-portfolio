import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { siteData } from '@/data/siteData'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { cn } from '@/utils/cn'
import { Wordmark } from './Wordmark'

// Sections that belong under a nav item but have their own id (Showreel and Short-form both live under "Work").
const ALIASES: Record<string, string> = { showreel: 'work', reels: 'work', creators: 'work', tools: 'services' }
const ids = [...siteData.nav.map((n) => n.href.replace('#', '')), ...Object.keys(ALIASES)]

/**
 * Floating pill navbar. Condenses slightly after scrolling.
 * The wordmark acts as the "Home" link. Contact is styled as the CTA.
 */
export function Navbar() {
  const reduce = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const spied = useScrollSpy(ids)
  const active = spied ? (ALIASES[spied] ?? spied) : null
  const toggleRef = useRef<HTMLButtonElement>(null)

  useLockBodyScroll(menuOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu with Esc and when the viewport grows past the mobile breakpoint.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => window.innerWidth >= 768 && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const links = siteData.nav.filter((n) => n.href !== '#contact')
  const contact = siteData.nav.find((n) => n.href === '#contact')

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5">
        <motion.nav
          aria-label="Primary"
          initial={{ opacity: 0, y: reduce ? 0 : -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            'pointer-events-auto flex w-full max-w-3xl items-center justify-between gap-6 rounded-full border pl-5 pr-2 transition-[background-color,border-color,padding,backdrop-filter] duration-500 ease-out-expo',
            scrolled
              ? 'h-14 border-line bg-ink/80 backdrop-blur-md'
              : 'h-16 border-transparent bg-transparent',
          )}
        >
          <Wordmark onNavigate={() => setMenuOpen(false)} />

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => {
              const isActive = active === l.href.slice(1)
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative block rounded-full px-4 py-2 text-sm transition-colors duration-300',
                      isActive ? 'text-paper' : 'text-mute hover:text-paper',
                    )}
                  >
                    {l.label}
                    <span
                      aria-hidden
                      className={cn(
                        'absolute inset-x-4 -bottom-0.5 h-px origin-left bg-ember transition-transform duration-500 ease-out-expo',
                        isActive ? 'scale-x-100' : 'scale-x-0',
                      )}
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            {contact && (
              <a
                href={contact.href}
                className="hidden h-10 items-center rounded-full bg-ember px-5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-paper md:inline-flex"
              >
                {contact.label}
              </a>
            )}
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((o) => !o)}
              className="grid size-10 place-items-center rounded-full border border-line text-paper md:hidden"
            >
              {menuOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-8 md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {siteData.nav.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: reduce ? 0 : 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduce ? 0 : 0.08 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      'display block py-2 text-5xl',
                      l.href === '#contact' ? 'text-ember' : 'text-paper',
                    )}
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
