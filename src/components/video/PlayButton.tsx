import { Play } from 'lucide-react'
import { cn } from '@/utils/cn'

/** Decorative play affordance. The surrounding <button> carries the accessible name. */
export function PlayButton({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'grid place-items-center rounded-full bg-ember text-ink shadow-[0_0_0_0_rgba(255,75,43,0.5)]',
        'transition-[transform,box-shadow,background-color] duration-500 ease-out-expo',
        'group-hover/play:scale-110 group-hover/play:bg-paper group-hover/play:shadow-[0_0_0_10px_rgba(255,75,43,0.18)]',
        size === 'sm' && 'size-12',
        size === 'md' && 'size-16',
        size === 'lg' && 'size-20 sm:size-24',
        className,
      )}
    >
      <Play
        className={cn(
          'translate-x-[6%] fill-current',
          size === 'sm' && 'size-5',
          size === 'md' && 'size-6',
          size === 'lg' && 'size-8 sm:size-9',
        )}
      />
    </span>
  )
}
