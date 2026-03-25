'use client'

import { CardData, THEME_COLORS, getContrastColor } from '@/lib/types'
import { VerifiedBadge } from '@/components/VerifiedBadge'

interface Props { data: CardData }

export function TemplateC({ data }: Props) {
  const themeColor = THEME_COLORS[data.theme]
  const textColor = getContrastColor(themeColor)
  const photoSrc = data.photo

  return (
    <div style={{ width: 400, height: 500, display: 'flex', overflow: 'hidden' }}>
      {/* Left: Photo (55%) */}
      <div style={{ width: '55%', position: 'relative', flexShrink: 0 }}>
        {photoSrc ? (
          <img src={photoSrc} alt="brand" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }} />
        ) : (
          <div style={{ width: '100%', height: '100%', background: 'linear-gradient(160deg, #1a1a1a 0%, #333 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#555', fontSize: 13 }}>Photo</span>
          </div>
        )}
        <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: 40, background: `linear-gradient(to right, transparent, ${themeColor})` }} />
      </div>

      {/* Right: Text zone (45%) */}
      <div style={{ flex: 1, backgroundColor: themeColor, display: 'flex', flexDirection: 'column', padding: '28px 18px', justifyContent: 'space-between' }}>
        {/* Identity */}
        <div>
          <div style={{ width: 42, height: 42, borderRadius: '50%', overflow: 'hidden', marginBottom: 12, backgroundColor: 'rgba(0,0,0,0.15)', border: `2px solid ${textColor === '#FFFFFF' ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.2)'}` }}>
            {photoSrc && <img src={photoSrc} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />}
          </div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 13, color: textColor, marginBottom: 3 }}>{data.displayName}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: textColor, opacity: 0.7 }}>{data.handle}</span>
            <VerifiedBadge color={textColor} size={12} />
          </div>
        </div>

        {/* Headline — each word stacked */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', paddingTop: 20 }}>
          <div>
            {data.headline.split(' ').map((word, i) => (
              <div key={i} style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 28, lineHeight: 1.1, color: textColor }}>
                {word}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
