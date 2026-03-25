'use client'

import { CardData, THEME_COLORS } from '@/lib/types'
import { VerifiedBadge } from '@/components/VerifiedBadge'

interface Props { data: CardData }

export function TemplateB({ data }: Props) {
  const themeColor = THEME_COLORS[data.theme]
  const photoSrc = data.photo

  return (
    <div style={{ width: 400, backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', overflow: 'hidden' }}>
      {/* Photo */}
      <div style={{ height: 240, overflow: 'hidden' }}>
        {photoSrc ? (
          <img src={photoSrc} alt="brand" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }} />
        ) : (
          <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#bbb', fontSize: 14 }}>Upload your photo</span>
          </div>
        )}
      </div>

      {/* Theme separator */}
      <div style={{ height: 4, backgroundColor: themeColor }} />

      {/* Content */}
      <div style={{ padding: '20px 22px 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{ width: 46, height: 46, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, backgroundColor: '#e5e5e5', border: `2px solid ${themeColor}` }}>
            {photoSrc && <img src={photoSrc} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, color: '#0A0A0A' }}>{data.displayName}</span>
              <VerifiedBadge />
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>{data.handle}</div>
          </div>
        </div>

        <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 28, lineHeight: 1.15, color: themeColor, margin: '0 0 20px' }}>
          {data.headline}
        </p>
      </div>

      {/* Bottom accent */}
      <div style={{ height: 5, backgroundColor: themeColor }} />
    </div>
  )
}
