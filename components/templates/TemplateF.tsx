'use client'

/**
 * Template F — Color Block
 * Bold solid color fills the top third; photo circle straddles the boundary.
 * Modern graphic design / brand identity card aesthetic.
 */
import { CardData, THEME_COLORS, getContrastColor } from '@/lib/types'
import { VerifiedBadge } from '@/components/VerifiedBadge'

interface Props { data: CardData }

const TOP_HEIGHT = 165
const AVATAR_SIZE = 96
const AVATAR_OFFSET = TOP_HEIGHT - AVATAR_SIZE / 2  // top edge of avatar

export function TemplateF({ data }: Props) {
  const themeColor = THEME_COLORS[data.theme]
  const topTextColor = getContrastColor(themeColor)
  const photoSrc = data.photo

  return (
    <div style={{ width: 400, position: 'relative', overflow: 'hidden', backgroundColor: '#0A0A0A' }}>

      {/* Top color block */}
      <div style={{ height: TOP_HEIGHT, backgroundColor: themeColor, position: 'relative' }}>
        {/* Subtle diagonal stripe texture */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.06,
          backgroundImage: 'repeating-linear-gradient(45deg, #000 0px, #000 1px, transparent 1px, transparent 8px)',
        }} />

        {/* Top-left corner label */}
        <div style={{ position: 'absolute', top: 18, left: 20 }}>
          <div style={{ fontFamily: '"Bebas Neue", cursive', fontSize: 11, letterSpacing: '0.25em', color: topTextColor, opacity: 0.5, textTransform: 'uppercase' }}>
            Brand Card
          </div>
        </div>

        {/* Top-right: tiny handle */}
        <div style={{ position: 'absolute', top: 18, right: 20 }}>
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: topTextColor, opacity: 0.5, letterSpacing: '0.05em' }}>
            {data.handle}
          </span>
        </div>
      </div>

      {/* Avatar — absolutely positioned straddling the boundary */}
      <div style={{
        position: 'absolute',
        top: AVATAR_OFFSET,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 10,
        width: AVATAR_SIZE,
        height: AVATAR_SIZE,
        borderRadius: '50%',
        overflow: 'hidden',
        backgroundColor: '#1a1a1a',
        border: `4px solid #0A0A0A`,
        boxShadow: `0 0 0 3px ${themeColor}`,
      }}>
        {photoSrc ? (
          <img src={photoSrc} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
        ) : (
          <div style={{ width: '100%', height: '100%', background: '#222' }} />
        )}
      </div>

      {/* Bottom dark section */}
      <div style={{ backgroundColor: '#0A0A0A', paddingTop: AVATAR_SIZE / 2 + 16, paddingBottom: 28, paddingLeft: 24, paddingRight: 24 }}>

        {/* Name + verified */}
        <div style={{ textAlign: 'center', marginBottom: 4 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, color: '#FFFFFF', letterSpacing: '0.04em' }}>
              {data.displayName}
            </span>
            <VerifiedBadge color={themeColor} size={15} />
          </div>
        </div>

        {/* Handle */}
        <div style={{ textAlign: 'center', fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.35)', marginBottom: 20, letterSpacing: '0.04em' }}>
          {data.handle}
        </div>

        {/* Thin rule */}
        <div style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.07)', marginBottom: 20 }} />

        {/* Headline */}
        <p style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 700,
          fontSize: 34,
          lineHeight: 1.15,
          textAlign: 'center',
          color: themeColor,
          margin: '0 0 24px',
        }}>
          {data.headline}
        </p>

        {/* Bottom bar */}
        <div style={{ height: 4, backgroundColor: themeColor, borderRadius: 2 }} />
      </div>
    </div>
  )
}
