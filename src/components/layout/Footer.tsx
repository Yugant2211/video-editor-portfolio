import { siteData } from '@/data/siteData'
import { Wordmark } from './Wordmark'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { brand, nav, footer, contact } = siteData
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-10 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-xs text-sm text-mute">{brand.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-2 text-sm text-mute">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-paper">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="mt-2 flex flex-wrap gap-x-2 text-sm text-mute">
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-paper">
                {contact.email}
              </a>
            </li>
            <li>
              <a href={`tel:${contact.phone.tel}`} className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-paper">
                {contact.phone.display}
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container-x border-t border-line py-6 text-xs text-mute">
        © {YEAR} {brand.name}. {footer.note}
      </div>
    </footer>
  )
}
