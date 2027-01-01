'use client'

/**
 * Template H: Steel
 * Matches the personal letters. Headline on a flat colour, and below it the address
 * side of a steel envelope, with the photo as the stamp and the name as the address.
 */
import { CardData, THEME_COLORS, getContrastColor } from '@/lib/types'
import { VerifiedBadge } from '@/components/VerifiedBadge'
import { STEEL } from '@/lib/steel'

interface Props { data: CardData }

export function TemplateH({ data }: Props) {
  const bg = data.theme === 'cobalt' ? STEEL.cobalt : THEME_COLORS[data.theme]
  const long = data.headline.length > 70
  const initials = data.displayName.split(/\s+/).map((w) => w[0] ?? '').join('').slice(0, 2).toUpperCase()

  return (
    <div style={{ width: 400, minHeight: 500, backgroundColor: bg, padding: '34px 20px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 28, boxSizing: 'border-box' }}>
      <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: long ? 24 : 32, lineHeight: 1.12, color: getContrastColor(bg), margin: '0 8px', overflowWrap: 'anywhere' }}>
        {data.headline}
      </p>

      <div style={{ position: 'relative', width: 360, height: 236, flexShrink: 0, borderRadius: 3, overflow: 'hidden', boxShadow: '0 12px 22px rgba(0,0,0,0.35)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={STEEL.plate} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 360, height: 236, maxWidth: 'none' }} />
        <div style={{ position: 'absolute', right: 34, top: 26, width: 112, height: 140, border: '5px solid #fff', backgroundColor: STEEL.cobalt, boxShadow: '0 2px 5px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {data.photo
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={data.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
            : <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 36, color: '#fff' }}>{initials}</span>}
        </div>
        <div style={{ position: 'absolute', left: 36, bottom: 32, width: 170, color: STEEL.ink }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20, lineHeight: 1.1, overflowWrap: 'anywhere' }}>
            {data.displayName} <span style={{ display: 'inline-block', verticalAlign: '-2px' }}><VerifiedBadge color={STEEL.cobalt} size={16} /></span>
          </div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 13, marginTop: 6, overflowWrap: 'anywhere' }}>{data.handle}</div>
        </div>
      </div>
    </div>
  )
}
