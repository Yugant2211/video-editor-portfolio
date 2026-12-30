import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

/** Small uppercase label used on media cards. One component so every chip has identical height. */
export function Chip({
  children,
  tone = 'solid',
  className,
}: {
  children: ReactNode
  tone?: 'solid' | 'outline'
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex h-6 items-center rounded-[3px] px-2 text-[0.6875rem] font-medium uppercase leading-none tracking-[0.14em] backdrop-blur-[2px]',
        tone === 'solid' ? 'bg-ink/75 text-paper' : 'border border-paper/25 bg-ink/60 text-paper/85',
        className,
      )}
    >
      {children}
    </span>
  )
}
