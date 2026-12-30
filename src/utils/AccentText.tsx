import type { ReactNode } from 'react'

/**
 * Renders a string where *word* segments become italic serif accents.
 * Keeps headlines editable as plain strings in siteData.
 */
export function AccentText({ text }: { text: string }): ReactNode {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') ? (
          <em key={i} className="italic text-ember">
            {part.slice(1, -1)}
          </em>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  )
}
