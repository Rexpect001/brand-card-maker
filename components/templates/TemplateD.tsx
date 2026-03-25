'use client'

/**
 * Template D — Magazine Cover
 * Full-bleed photo, gradient overlay, editorial headline anchored to the bottom.
 * Feels like a Vogue/editorial cover shot.
 */
import { CardData, THEME_COLORS } from '@/lib/types'
import { VerifiedBadge } from '@/components/VerifiedBadge'

interface Props { data: CardData }

export function TemplateD({ data }: Props) {
  const themeColor = THEME_COLORS[data.theme]
  const photoSrc = data.photo

  return (
    <div style={{ width: 400, height: 520, position: 'relative', overflow: 'hidden', backgroundColor: '#111' }}>
      {/* Full-bleed photo */}
      {photoSrc ? (
        <img
          src={photoSrc}
          alt="brand"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
        />
      ) : (
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, #1a1a1a 0%, #2d2d2d 60%, #111 100%)' }} />
      )}

      {/* Top gradient (for header readability) */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 140, background: 'linear-gradient(to bottom, rgba(0,0,0,0.65), transparent)', zIndex: 1 }} />

      {/* Bottom gradient (deep, for headline) */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 260, background: 'linear-gradient(to top, rgba(0,0,0,0.95) 30%, rgba(0,0,0,0.6) 70%, transparent)', zIndex: 1 }} />

      {/* Left accent bar */}
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 5, backgroundColor: themeColor, zIndex: 3 }} />

      {/* Top-right: identity */}
      <div style={{ position: 'absolute', top: 20, right: 20, zIndex: 2, textAlign: 'right' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4, marginBottom: 2 }}>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 12, color: '#FFFFFF', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            {data.displayName}
          </span>
          <VerifiedBadge color="#FFFFFF" size={13} />
        </div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.04em' }}>
          {data.handle}
        </div>
      </div>

      {/* Small avatar — top left (after bar) */}
      <div style={{ position: 'absolute', top: 18, left: 18, zIndex: 2 }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.1)', border: `2px solid ${themeColor}` }}>
          {photoSrc && <img src={photoSrc} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />}
        </div>
      </div>

      {/* Bottom: headline block */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 2, padding: '0 22px 28px 22px' }}>
        {/* Thin rule above headline */}
        <div style={{ height: 1, backgroundColor: themeColor, marginBottom: 14, opacity: 0.8 }} />
        <p style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 700,
          fontSize: 40,
          lineHeight: 1.1,
          color: '#FFFFFF',
          margin: 0,
        }}>
          {data.headline}
        </p>
        {/* Accent underline */}
        <div style={{ height: 3, width: 48, backgroundColor: themeColor, marginTop: 10 }} />
      </div>
    </div>
  )
}
