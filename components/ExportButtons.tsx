'use client'

import { RefObject, useState } from 'react'
import { CardData } from '@/lib/types'
import { downloadCardPng, copyCardToClipboard, openTweetIntent } from '@/lib/exportCard'

interface Props {
  cardRef: RefObject<HTMLDivElement>
  data: CardData
  onToast: (msg: string) => void
}

export function ExportButtons({ cardRef, data, onToast }: Props) {
  const [loading, setLoading] = useState<string | null>(null)

  async function handleDownload() {
    if (!cardRef.current) return
    setLoading('download')
    try {
      await downloadCardPng(cardRef.current)
      onToast('Card downloaded as PNG')
    } catch (e) {
      onToast('Export failed — please try again')
      console.error(e)
    } finally {
      setLoading(null)
    }
  }

  async function handleInstagram() {
    if (!cardRef.current) return
    setLoading('instagram')
    try {
      await copyCardToClipboard(cardRef.current)
      onToast('Image copied. Open Instagram and paste into your story or post.')
    } catch {
      // Clipboard API may be denied — fall back to download
      try {
        await downloadCardPng(cardRef.current)
        onToast('Clipboard access denied. Card downloaded instead.')
      } catch (e) {
        onToast('Export failed — please try again')
        console.error(e)
      }
    } finally {
      setLoading(null)
    }
  }

  function handleTweet() {
    openTweetIntent(data.headline)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
      {/* Primary: Download PNG */}
      <button
        onClick={handleDownload}
        disabled={loading === 'download'}
        style={{
          backgroundColor: '#C9A84C',
          color: '#0A0A0A',
          border: 'none',
          borderRadius: 8,
          padding: '12px 20px',
          fontFamily: 'Syne, sans-serif',
          fontWeight: 700,
          fontSize: 13,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          cursor: loading === 'download' ? 'wait' : 'pointer',
          opacity: loading === 'download' ? 0.7 : 1,
          transition: 'opacity 0.15s',
          width: '100%',
        }}
      >
        {loading === 'download' ? 'Exporting…' : '↓ Download PNG (3×)'}
      </button>

      {/* Secondary row */}
      <div style={{ display: 'flex', gap: 8 }}>
        {/* Share to X */}
        <button
          onClick={handleTweet}
          style={{
            flex: 1,
            backgroundColor: '#000000',
            color: '#FFFFFF',
            border: '1px solid #333',
            borderRadius: 8,
            padding: '10px 14px',
            fontFamily: 'DM Sans, sans-serif',
            fontWeight: 600,
            fontSize: 12,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <XIcon />
          Post to X
        </button>

        {/* Share to Instagram */}
        <button
          onClick={handleInstagram}
          disabled={loading === 'instagram'}
          style={{
            flex: 1,
            backgroundColor: 'transparent',
            color: '#E1306C',
            border: '1px solid #E1306C',
            borderRadius: 8,
            padding: '10px 14px',
            fontFamily: 'DM Sans, sans-serif',
            fontWeight: 600,
            fontSize: 12,
            cursor: loading === 'instagram' ? 'wait' : 'pointer',
            opacity: loading === 'instagram' ? 0.6 : 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <InstagramIcon />
          {loading === 'instagram' ? '…' : 'Copy for IG'}
        </button>
      </div>
    </div>
  )
}

function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.736l7.737-8.835L1.254 2.25H8.08l4.213 5.567L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}
