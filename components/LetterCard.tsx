'use client'
import { forwardRef } from 'react'

export interface LetterCardData {
  recipientName: string
  body: string
  closing: string
  date: string
}

const LetterCard = forwardRef<HTMLDivElement, { data: LetterCardData }>(
  function LetterCard({ data }, ref) {
    const { recipientName, body, closing, date } = data

    return (
      <div
        ref={ref}
        style={{
          width: 480,
          background: '#FEFCF5',
          fontFamily: 'DM Sans, sans-serif',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Letterhead */}
        <div style={{ padding: '36px 44px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{
                fontFamily: '"Bebas Neue", cursive',
                fontSize: 26,
                letterSpacing: '0.14em',
                color: '#C9A84C',
                lineHeight: 1,
              }}>
                JOHNSON ALABI
              </div>
              <div style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#aaa',
                marginTop: 6,
                textTransform: 'uppercase',
              }}>
                @sir_rexpect
              </div>
            </div>
            {/* Decorative stacked bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end', marginTop: 6 }}>
              <div style={{ width: 28, height: 2, background: '#C9A84C' }} />
              <div style={{ width: 18, height: 2, background: '#C9A84C', opacity: 0.5 }} />
              <div style={{ width: 10, height: 2, background: '#C9A84C', opacity: 0.25 }} />
            </div>
          </div>

          {/* Letterhead divider */}
          <div style={{
            height: 1,
            background: 'linear-gradient(90deg, #C9A84C 0%, #C9A84C 45%, rgba(201,168,76,0.15) 100%)',
            marginTop: 20,
          }} />
        </div>

        {/* Body */}
        <div style={{ padding: '24px 44px 44px' }}>
          {/* Date */}
          <div style={{
            textAlign: 'right',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 12,
            color: '#aaa',
            marginBottom: 28,
            letterSpacing: '0.01em',
          }}>
            {date}
          </div>

          {/* Salutation */}
          <div style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 14,
            color: '#1a1a1a',
            marginBottom: 16,
            fontWeight: 600,
          }}>
            Dear {recipientName || '[Recipient]'},
          </div>

          {/* Letter body */}
          <div style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 14,
            color: '#2a2a2a',
            lineHeight: 1.82,
            whiteSpace: 'pre-wrap',
            marginBottom: 30,
            minHeight: 64,
          }}>
            {body || 'Your letter text will appear here…'}
          </div>

          {/* Closing */}
          <div style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 14,
            color: '#2a2a2a',
          }}>
            {closing},
          </div>

          {/* Signature block */}
          <div style={{ marginTop: 14 }}>
            <div style={{
              fontFamily: '"Dancing Script", cursive',
              fontWeight: 700,
              fontSize: 44,
              color: '#1a1a1a',
              lineHeight: 1.05,
              marginBottom: 8,
            }}>
              Johnson Alabi
            </div>
            <div style={{
              width: 148,
              height: 1,
              background: '#bbb',
              marginBottom: 8,
            }} />
            <div style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: '#888',
              textTransform: 'uppercase',
            }}>
              Johnson Alabi
            </div>
          </div>
        </div>

        {/* Gold footer bar */}
        <div style={{ height: 6, background: '#C9A84C' }} />
      </div>
    )
  }
)

export default LetterCard
