import { ArrowUpRight } from 'lucide-react'
import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface ButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'> {
  variant?: 'primary' | 'ghost'
  size?: 'md' | 'lg'
  arrow?: boolean
  className?: string
  children: ReactNode
}

/** Link-styled button. Anchors are used throughout because every CTA navigates (scroll, mailto, external). */
export function Button({
  variant = 'primary',
  size = 'md',
  arrow = false,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <a
      {...rest}
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight',
        'transition-[background-color,color,border-color,transform] duration-300 ease-out-expo',
        'active:scale-[0.98]',
        size === 'md' ? 'h-11 px-6 text-sm' : 'h-14 px-8 text-base',
        variant === 'primary' &&
          'bg-ember text-ink hover:bg-paper',
        variant === 'ghost' &&
          'border border-line text-paper hover:border-paper/60 hover:bg-paper/[0.04]',
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </a>
  )
}
