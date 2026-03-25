'use client'

/**
 * Template E — Dark Luxury
 * Near-black card, centered layout, decorative lines, concentric arc motif.
 * Premium / awards-show aesthetic.
 */
import { CardData, THEME_COLORS } from '@/lib/types'
import { VerifiedBadge } from '@/components/VerifiedBadge'

interface Props { data: CardData }

export function TemplateE({ data }: Props) {
  const themeColor = THEME_COLORS[data.theme]
  const photoSrc = data.photo

  return (
    <div style={{ width: 400, backgroundColor: '#070707', position: 'relative', overflow: 'hidden', padding: '32px 36px 28px' }}>

      {/* Background decoration: concentric arcs top-right */}
      <div style={{ position: 'absolute', top: -60, right: -60, opacity: 0.12, pointerEvents: 'none' }}>
        <svg width="220" height="220" viewBox="0 0 220 220" fill="none">
          <circle cx="220" cy="0" r="70" stroke={themeColor} strokeWidth="1.5" />
          <circle cx="220" cy="0" r="105" stroke={themeColor} strokeWidth="1" />
          <circle cx="220" cy="0" r="140" stroke={themeColor} strokeWidth="0.5" />
          <circle cx="220" cy="0" r="175" stroke={themeColor} strokeWidth="0.5" />
        </svg>
      </div>

      {/* Background decoration: arcs bottom-left (mirrored) */}
      <div style={{ position: 'absolute', bottom: -60, left: -60, opacity: 0.07, pointerEvents: 'none' }}>
        <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
          <circle cx="0" cy="180" r="60" stroke={themeColor} strokeWidth="1" />
          <circle cx="0" cy="180" r="95" stroke={themeColor} strokeWidth="0.5" />
        </svg>
      </div>

      {/* Top decorative lines */}
      <div style={{ marginBottom: 28, position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ flex: 1, height: 1, backgroundColor: themeColor }} />
          <svg width="8" height="8" viewBox="0 0 8 8" fill={themeColor}>
            <polygon points="4,0 8,4 4,8 0,4" />
          </svg>
          <div style={{ flex: 1, height: 1, backgroundColor: themeColor }} />
        </div>
        <div style={{ height: 1, backgroundColor: themeColor, opacity: 0.25, marginTop: 4 }} />
      </div>

      {/* Photo circle */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16, position: 'relative', zIndex: 1 }}>
        <div style={{
          width: 92,
          height: 92,
          borderRadius: '50%',
          overflow: 'hidden',
          backgroundColor: '#1a1a1a',
          border: `3px solid ${themeColor}`,
          boxShadow: `0 0 0 6px rgba(${hexToRgb(themeColor)}, 0.12)`,
        }}>
          {photoSrc ? (
            <img src={photoSrc} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', background: '#222' }} />
          )}
        </div>
      </div>

      {/* Name */}
      <div style={{ textAlign: 'center', marginBottom: 4, position: 'relative', zIndex: 1 }}>
        <span style={{ fontFamily: '"Bebas Neue", cursive', fontSize: 24, letterSpacing: '0.18em', color: '#FFFFFF', textTransform: 'uppercase' }}>
          {data.displayName}
        </span>
      </div>

      {/* Handle + badge */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 5, marginBottom: 24, position: 'relative', zIndex: 1 }}>
        <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.06em' }}>
          {data.handle}
        </span>
        <VerifiedBadge color={themeColor} size={14} />
      </div>

      {/* Dotted divider */}
      <div style={{ marginBottom: 24, position: 'relative', zIndex: 1 }}>
        <div style={{
          height: 1,
          backgroundImage: `repeating-linear-gradient(to right, ${themeColor} 0px, ${themeColor} 4px, transparent 4px, transparent 10px)`,
          opacity: 0.4,
        }} />
      </div>

      {/* Headline */}
      <div style={{ textAlign: 'center', marginBottom: 24, position: 'relative', zIndex: 1 }}>
        <p style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 700,
          fontSize: 32,
          lineHeight: 1.15,
          color: themeColor,
          margin: 0,
        }}>
          {data.headline}
        </p>
      </div>

      {/* Bottom decorative lines */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ height: 1, backgroundColor: themeColor, opacity: 0.25, marginBottom: 4 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ flex: 1, height: 1, backgroundColor: themeColor }} />
          <svg width="8" height="8" viewBox="0 0 8 8" fill={themeColor}>
            <polygon points="4,0 8,4 4,8 0,4" />
          </svg>
          <div style={{ flex: 1, height: 1, backgroundColor: themeColor }} />
        </div>
      </div>
    </div>
  )
}

function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `${r},${g},${b}`
}
