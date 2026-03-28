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

  // Onyx theme: flip to white poster with black text
  const isOnyx = data.theme === 'onyx'
  const bg        = isOnyx ? '#F8F8F8' : '#080808'
  const accent    = isOnyx ? '#0A0A0A' : themeColor
  const textPrimary  = isOnyx ? '#0A0A0A' : '#FFFFFF'
  const textMuted    = isOnyx ? 'rgba(0,0,0,0.38)' : 'rgba(255,255,255,0.35)'
  const glowA     = isOnyx ? 'rgba(0,0,0,0.06)' : `${themeColor}35`
  const glowB     = isOnyx ? 'transparent' : `${themeColor}18`
  const ruleColor = isOnyx ? 'rgba(0,0,0,0.15)' : `${accent}80`
  const photoBg   = isOnyx ? '#e0e0e0' : '#1c1c1c'

  return (
    <div style={{
      width: 400,
      backgroundColor: bg,
      position: 'relative',
      overflow: 'hidden',
      padding: '44px 36px 36px',
      backgroundImage: `
        radial-gradient(ellipse 260px 200px at 90% -10%, ${glowA} 0%, transparent 70%),
        radial-gradient(ellipse 180px 140px at 10% 100%, ${glowB} 0%, transparent 60%)
      `,
    }}>

      {/* Corner accent — top-right triangle */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 0, height: 0,
        borderTop: `48px solid ${accent}`,
        borderLeft: '48px solid transparent',
        opacity: isOnyx ? 0.9 : 0.6,
      }} />

      {/* Photo circle */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
        <div style={{
          width: 84, height: 84, borderRadius: '50%', overflow: 'hidden',
          backgroundColor: photoBg,
          border: `2px solid ${accent}`,
          boxShadow: isOnyx ? `0 4px 16px rgba(0,0,0,0.18)` : `0 0 20px ${accent}50`,
        }}>
          {photoSrc ? (
            <img src={photoSrc} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', background: photoBg }} />
          )}
        </div>
      </div>

      {/* Name */}
      <div style={{ textAlign: 'center', marginBottom: 5 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, color: textPrimary, letterSpacing: '0.04em' }}>
            {data.displayName}
          </span>
          <VerifiedBadge color={accent} size={15} />
        </div>
      </div>

      {/* Handle */}
      <div style={{ textAlign: 'center', fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: textMuted, letterSpacing: '0.06em', marginBottom: 32 }}>
        {data.handle}
      </div>

      {/* Horizontal rule */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
        <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, transparent, ${ruleColor})` }} />
        <div style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: accent }} />
        <div style={{ flex: 1, height: 1, background: `linear-gradient(to left, transparent, ${ruleColor})` }} />
      </div>

      {/* Headline */}
      <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 30, lineHeight: 1.25, textAlign: 'center', color: textPrimary, margin: '0 0 32px' }}>
        {data.headline}
      </p>

      {/* Bottom rule */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, transparent, ${ruleColor})` }} />
        <div style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: accent }} />
        <div style={{ flex: 1, height: 1, background: `linear-gradient(to left, transparent, ${ruleColor})` }} />
      </div>

      {/* Footer label */}
      <div style={{ marginTop: 14, textAlign: 'center', fontFamily: 'Syne, sans-serif', fontSize: 10, fontWeight: 700, letterSpacing: '0.18em', color: isOnyx ? 'rgba(0,0,0,0.25)' : `${accent}70`, textTransform: 'uppercase' }}>
        {data.handle}
      </div>
    </div>
  )
}
