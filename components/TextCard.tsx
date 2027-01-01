'use client'

import { forwardRef } from 'react'
import { STEEL } from '@/lib/steel'

export interface TextCardData {
  text: string
  displayName: string
  handle: string
  background: string
  textColor: string
  fontSize: 'sm' | 'md' | 'lg'
  currentPage: number   // 0-indexed
  totalPages: number
  steel?: boolean       // adds the steel flap used on the letters
}

const FONT_SIZES = { sm: 16, md: 21, lg: 27 }

interface Props { data: TextCardData }

export const TextCard = forwardRef<HTMLDivElement, Props>(({ data }, ref) => {
  const fs = FONT_SIZES[data.fontSize]
  const muted = data.steel ? 'rgba(11,27,69,0.72)' : data.textColor === '#FFFFFF' ? 'rgba(255,255,255,0.38)' : 'rgba(0,0,0,0.32)'
  const rule  = data.textColor === '#FFFFFF' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'
  const showPager = data.totalPages > 1

  return (
    <div
      ref={ref}
      style={{
        width: 400,
        minHeight: 400,
        backgroundColor: data.background,
        padding: data.steel ? '158px 40px 36px' : '48px 40px 36px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      {data.steel && (
        <div style={{ position: 'absolute', left: 0, top: 0, width: 400, height: 122, overflow: 'hidden' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={STEEL.flap} alt="" style={{ position: 'absolute', left: 0, bottom: 0, width: 400, height: 159, maxWidth: 'none' }} />
        </div>
      )}

      {/* Page indicator — top right, only when multi-page */}
      {showPager && (
        <div style={{
          position: 'absolute',
          top: data.steel ? 134 : 18,
          right: 20,
          fontFamily: 'Syne, sans-serif',
          fontWeight: 700,
          fontSize: 10,
          letterSpacing: '0.12em',
          color: muted,
        }}>
          {data.currentPage + 1}&thinsp;/&thinsp;{data.totalPages}
        </div>
      )}

      {/* Main text */}
      <p
        style={{
          fontFamily: 'DM Sans, sans-serif',
          fontSize: fs,
          lineHeight: 1.68,
          color: data.textColor,
          margin: 0,
          flex: 1,
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          paddingRight: showPager ? 32 : 0,
        }}
      >
        {data.text || 'Your note goes here…'}
      </p>

      {/* Attribution */}
      <div style={{ marginTop: 36 }}>
        <div style={{ height: 1, backgroundColor: rule, marginBottom: 16 }} />
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 13, color: data.textColor, letterSpacing: '0.04em', marginBottom: 3 }}>
              {data.displayName}
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: muted, letterSpacing: '0.05em' }}>
              {data.handle}
            </div>
          </div>
          {/* Page dot row */}
          {showPager && (
            <div style={{ display: 'flex', gap: 4, paddingBottom: 2 }}>
              {Array.from({ length: data.totalPages }).map((_, i) => (
                <div key={i} style={{
                  width: i === data.currentPage ? 14 : 5,
                  height: 5,
                  borderRadius: 3,
                  backgroundColor: i === data.currentPage ? data.textColor : muted,
                  transition: 'width 0.2s',
                }} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
})

TextCard.displayName = 'TextCard'
