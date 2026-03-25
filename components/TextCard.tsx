'use client'

import { forwardRef } from 'react'

export interface TextCardData {
  text: string
  displayName: string
  handle: string
  background: string   // hex
  textColor: string    // computed from background
  fontSize: 'sm' | 'md' | 'lg'
}

const FONT_SIZES = { sm: 16, md: 21, lg: 27 }

interface Props { data: TextCardData }

export const TextCard = forwardRef<HTMLDivElement, Props>(({ data }, ref) => {
  const fs = FONT_SIZES[data.fontSize]
  const muted = data.textColor === '#FFFFFF' ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.35)'
  const rule  = data.textColor === '#FFFFFF' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.12)'

  return (
    <div
      ref={ref}
      style={{
        width: 400,
        minHeight: 400,
        backgroundColor: data.background,
        padding: '48px 40px 36px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      {/* Main text */}
      <p
        style={{
          fontFamily: 'DM Sans, sans-serif',
          fontSize: fs,
          lineHeight: 1.65,
          color: data.textColor,
          margin: 0,
          flex: 1,
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
        }}
      >
        {data.text || 'Your note goes here…'}
      </p>

      {/* Attribution */}
      <div style={{ marginTop: 36 }}>
        <div style={{ height: 1, backgroundColor: rule, marginBottom: 18 }} />
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 13, color: data.textColor, letterSpacing: '0.04em', marginBottom: 4 }}>
          {data.displayName}
        </div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: muted, letterSpacing: '0.05em' }}>
          {data.handle}
        </div>
      </div>
    </div>
  )
})

TextCard.displayName = 'TextCard'
