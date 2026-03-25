'use client'

/**
 * Template G — Gradient Poster
 * Near-black card with a radial theme-color glow. Photo circle top-center,
 * centered identity, large centered headline. Great for announcements,
 * achievements, thought-leadership posts.
 */
import { CardData, THEME_COLORS } from '@/lib/types'
import { VerifiedBadge } from '@/components/VerifiedBadge'

interface Props { data: CardData }

export function TemplateG({ data }: Props) {
  const themeColor = THEME_COLORS[data.theme]
  const photoSrc = data.photo

  return (
    <div style={{
      width: 400,
      backgroundColor: '#080808',
      position: 'relative',
      overflow: 'hidden',
      padding: '44px 36px 36px',
      // Radial glow from theme color in top-right
      backgroundImage: `
        radial-gradient(ellipse 260px 200px at 90% -10%, ${themeColor}35 0%, transparent 70%),
        radial-gradient(ellipse 180px 140px at 10% 100%, ${themeColor}18 0%, transparent 60%)
      `,
      backgroundBlendMode: 'screen',
    }}>

      {/* Corner accent — top-right triangle */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 0, height: 0,
        borderTop: `48px solid ${themeColor}`,
        borderLeft: '48px solid transparent',
        opacity: 0.6,
      }} />

      {/* Photo circle */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
        <div style={{
          width: 84,
          height: 84,
          borderRadius: '50%',
          overflow: 'hidden',
          backgroundColor: '#1c1c1c',
          border: `2px solid ${themeColor}`,
          boxShadow: `0 0 20px ${themeColor}50`,
        }}>
          {photoSrc ? (
            <img src={photoSrc} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', background: '#1c1c1c' }} />
          )}
        </div>
      </div>

      {/* Name */}
      <div style={{ textAlign: 'center', marginBottom: 5 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, color: '#FFFFFF', letterSpacing: '0.04em' }}>
            {data.displayName}
          </span>
          <VerifiedBadge color={themeColor} size={15} />
        </div>
      </div>

      {/* Handle */}
      <div style={{ textAlign: 'center', fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.06em', marginBottom: 32 }}>
        {data.handle}
      </div>

      {/* Horizontal rule */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
        <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, transparent, ${themeColor}80)` }} />
        <div style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: themeColor }} />
        <div style={{ flex: 1, height: 1, background: `linear-gradient(to left, transparent, ${themeColor}80)` }} />
      </div>

      {/* Headline */}
      <p style={{
        fontFamily: 'Syne, sans-serif',
        fontWeight: 700,
        fontSize: 30,
        lineHeight: 1.25,
        textAlign: 'center',
        color: '#FFFFFF',
        margin: '0 0 32px',
      }}>
        {data.headline}
      </p>

      {/* Bottom rule */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, transparent, ${themeColor}80)` }} />
        <div style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: themeColor }} />
        <div style={{ flex: 1, height: 1, background: `linear-gradient(to left, transparent, ${themeColor}80)` }} />
      </div>

      {/* Footer label */}
      <div style={{ marginTop: 14, textAlign: 'center', fontFamily: 'Syne, sans-serif', fontSize: 10, fontWeight: 700, letterSpacing: '0.18em', color: `${themeColor}70`, textTransform: 'uppercase' }}>
        {data.handle}
      </div>
    </div>
  )
}
