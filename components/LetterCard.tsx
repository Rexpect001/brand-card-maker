'use client'
import { forwardRef } from 'react'

export interface LetterCardData {
  recipientName: string
  body: string
  closing: string
  date: string
}

const BLUE = '#1A56DB'
const BLUE_RGBA = (a: number) => `rgba(26,86,219,${a})`

const LetterCard = forwardRef<HTMLDivElement, { data: LetterCardData }>(
  function LetterCard({ data }, ref) {
    const { recipientName, body, closing, date } = data

    return (
      <div
        ref={ref}
        style={{
          width: 540,
          backgroundColor: '#FEFCF5',
          backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 12px, ${BLUE_RGBA(0.022)} 12px, ${BLUE_RGBA(0.022)} 13px)`,
          fontFamily: 'DM Sans, sans-serif',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Watermark monogram */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%) rotate(-25deg)',
          fontFamily: '"Bebas Neue", cursive',
          fontSize: 160,
          letterSpacing: '0.08em',
          color: BLUE,
          opacity: 0.045,
          userSelect: 'none',
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
          zIndex: 0,
        }}>
          JA
        </div>

        {/* Content sits above watermark */}
        <div style={{ position: 'relative', zIndex: 1 }}>

          {/* Letterhead */}
          <div style={{ padding: '36px 48px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{
                  fontFamily: '"Bebas Neue", cursive',
                  fontSize: 26,
                  letterSpacing: '0.14em',
                  color: BLUE,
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
              {/* Stacked bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end', marginTop: 6 }}>
                <div style={{ width: 28, height: 2, background: BLUE }} />
                <div style={{ width: 18, height: 2, background: BLUE, opacity: 0.5 }} />
                <div style={{ width: 10, height: 2, background: BLUE, opacity: 0.25 }} />
              </div>
            </div>

            {/* Divider */}
            <div style={{
              height: 1,
              background: `linear-gradient(90deg, ${BLUE} 0%, ${BLUE} 45%, ${BLUE_RGBA(0.12)} 100%)`,
              marginTop: 20,
            }} />
          </div>

          {/* Body */}
          <div style={{ padding: '24px 48px 48px' }}>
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

            {/* Salutation — just the name, no "Dear" */}
            <div style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: 14,
              color: '#1a1a1a',
              marginBottom: 16,
              fontWeight: 600,
            }}>
              {recipientName ? `${recipientName},` : '[Name],'}
            </div>

            {/* Letter body */}
            <div style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: 14,
              color: '#2a2a2a',
              lineHeight: 1.82,
              whiteSpace: 'pre-wrap',
              marginBottom: 30,
              minHeight: 80,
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

            {/* Signature */}
            <div style={{ marginTop: 14 }}>
              <div style={{
                fontFamily: '"Dancing Script", cursive',
                fontWeight: 700,
                fontSize: 30,
                color: '#1a1a1a',
                lineHeight: 1.1,
              }}>
                Johnson Alabi
              </div>
            </div>
          </div>
        </div>

        {/* Blue footer bar */}
        <div style={{ height: 6, background: BLUE }} />
      </div>
    )
  }
)

export default LetterCard
