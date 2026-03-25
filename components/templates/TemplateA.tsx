'use client'

import { CardData, THEME_COLORS, getContrastColor } from '@/lib/types'
import { VerifiedBadge } from '@/components/VerifiedBadge'

interface Props { data: CardData }

export function TemplateA({ data }: Props) {
  const themeColor = THEME_COLORS[data.theme]
  const photoSrc = data.photo

  return (
    <div style={{ width: 400, backgroundColor: '#0A0A0A', overflow: 'hidden' }}>
      {/* Photo zone */}
      <div style={{ position: 'relative', height: 300 }}>
        {photoSrc ? (
          <img
            src={photoSrc}
            alt="brand"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
          />
        ) : (
          <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #111 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#444', fontSize: 14, fontFamily: 'DM Sans, sans-serif' }}>Upload your photo</span>
          </div>
        )}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 100, background: 'linear-gradient(to bottom, transparent, #0A0A0A)' }} />
      </div>

      {/* Tweet overlay */}
      <div style={{ margin: '-52px 16px 0', backgroundColor: '#FFFFFF', borderRadius: 16, padding: '14px 18px', boxShadow: '0 8px 32px rgba(0,0,0,0.5)', position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{ width: 42, height: 42, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, backgroundColor: '#e5e5e5' }}>
            {photoSrc && <img src={photoSrc} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 14, color: '#0A0A0A' }}>{data.displayName}</span>
              <VerifiedBadge />
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#9CA3AF', marginTop: 1 }}>{data.handle}</div>
          </div>
        </div>
        <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 26, lineHeight: 1.15, color: themeColor, margin: 0 }}>
          {data.headline}
        </p>
      </div>

      {/* Accent bar */}
      <div style={{ height: 10, backgroundColor: themeColor, marginTop: 16 }} />
    </div>
  )
}
