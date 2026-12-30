import { AccentText } from '@/utils/AccentText'
import { cn } from '@/utils/cn'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  id?: string
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  id,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="display mt-5 text-[2.75rem] sm:text-6xl lg:text-7xl">
        <AccentText text={title} />
      </h2>
      {description && (
        <p className="mt-6 max-w-xl text-base leading-relaxed text-mute sm:text-lg [&:not(:first-child)]:mx-0">
          {description}
        </p>
      )}
    </Reveal>
  )
}
