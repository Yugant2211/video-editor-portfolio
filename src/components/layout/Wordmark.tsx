import { SGMark } from '@/components/brand/SGMark'
import { siteData } from '@/data/siteData'
import { cn } from '@/utils/cn'

/** SG monogram + written name (or a custom logo image when `brand.logo` is set). Doubles as the "Home" link. */
export function Wordmark({ onNavigate, className }: { onNavigate?: () => void; className?: string }) {
  const { name, logo } = siteData.brand
  return (
    <a
      href="#top"
      onClick={onNavigate}
      aria-label={`${name} — home`}
      className={cn('flex items-center gap-2.5 text-paper', className)}
    >
      {logo ? (
        <img src={logo} alt="" className="h-10 w-auto" />
      ) : (
        <>
          <SGMark className="size-9 shrink-0" />
          <span className="display whitespace-nowrap text-[1.375rem] leading-none">{name}</span>
        </>
      )}
    </a>
  )
}
