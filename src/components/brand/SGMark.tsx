import { useId } from 'react'
import { SG } from './sgGeometry'

interface SGMarkProps {
  /** `badge` adds the rounded charcoal tile (app-icon style). `plain` is transparent. */
  variant?: 'badge' | 'plain'
  className?: string
  /** Accessible name. Leave empty (default) when the mark sits next to the written name. */
  title?: string
}

/**
 * SG monogram — custom interlocking S and G with an editing playhead and a cut-bar crossbar.
 * Geometry lives in sgGeometry.ts (generated alongside the standalone SVG files in /public/brand),
 * so the website mark and the exported logo files are always identical.
 */
export function SGMark({ variant = 'plain', className, title }: SGMarkProps) {
  const uid = useId().replace(/:/g, '')
  const { gPath, sPath, strokeWidth: sw, gap, playheadX: px, bands, barPath, paper, ember, charcoal } = SG
  const id = (k: string) => `${k}${uid}`

  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title && <title>{title}</title>}
      {variant === 'badge' && <rect width="128" height="128" rx="28" fill={charcoal} />}
      <defs>
        {bands.map(([y0, y1], i) => (
          <clipPath key={i} id={id(`b${i}`)}>
            <rect x="0" y={y0} width="128" height={y1 - y0} />
          </clipPath>
        ))}
        {/* Where S passes over G, G gets a clearance gap — and vice-versa. */}
        <mask id={id('gapG')} maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128">
          <rect width="128" height="128" fill="#fff" />
          {bands.map(([, , over], i) =>
            over === 'S' ? (
              <path key={i} d={sPath} fill="none" stroke="#000" strokeWidth={sw + gap * 2} strokeLinecap="round" clipPath={`url(#${id(`b${i}`)})`} />
            ) : null,
          )}
        </mask>
        <mask id={id('gapS')} maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128">
          <rect width="128" height="128" fill="#fff" />
          {bands.map(([, , over], i) =>
            over === 'G' ? (
              <path key={i} d={gPath} fill="none" stroke="#000" strokeWidth={sw + gap * 2} clipPath={`url(#${id(`b${i}`)})`} />
            ) : null,
          )}
        </mask>
      </defs>
      <g fill="none" strokeLinejoin="round" transform="translate(-6 0)">
        <path d={`M${px} 20 V 112`} stroke={ember} strokeWidth="2.5" strokeLinecap="round" />
        <path d={`M${px - 6} 9 H${px + 6} V 15 L${px} 21 L${px - 6} 15 Z`} fill={ember} stroke="none" />
        <path d={gPath} stroke={paper} strokeWidth={sw} mask={`url(#${id('gapG')})`} />
        <path d={sPath} stroke={paper} strokeWidth={sw} strokeLinecap="round" mask={`url(#${id('gapS')})`} />
        {bands.map(([, , over], i) =>
          over === 'G' ? <path key={i} d={gPath} stroke={paper} strokeWidth={sw} clipPath={`url(#${id(`b${i}`)})`} /> : null,
        )}
        <path d={barPath} stroke={ember} strokeWidth={sw} />
      </g>
    </svg>
  )
}
