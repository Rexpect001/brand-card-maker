'use client'

import { useRef, useState, useCallback, useEffect } from 'react'
import Link from 'next/link'
import { BrandCard } from '@/components/BrandCard'
import { EditorPanel } from '@/components/editor/EditorPanel'
import { Toast } from '@/components/Toast'
import { DEFAULT_CARD, CardData } from '@/lib/types'
import { cropDataUrlToRatio } from '@/lib/cropImage'

export default function Home() {
  const [data, setData] = useState<CardData>(DEFAULT_CARD)
  const [toast, setToast] = useState<string | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleChange = useCallback((updates: Partial<CardData>) => {
    setData((prev) => ({ ...prev, ...updates }))
  }, [])

  // Auto re-crop photo when user switches platform / aspect ratio
  useEffect(() => {
    if (!data.originalPhoto || !data.aspectRatio) return
    cropDataUrlToRatio(data.originalPhoto, data.aspectRatio).then((photo) => {
      setData((prev) => ({ ...prev, photo }))
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.aspectRatio])

  const dismissToast = useCallback(() => setToast(null), [])

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#0d0d0d',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header */}
      <header
        style={{
          borderBottom: '1px solid #1e1e1e',
          padding: '16px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <span
            style={{
              fontFamily: '"Bebas Neue", cursive',
              fontSize: 22,
              letterSpacing: '0.06em',
              color: '#C9A84C',
            }}
          >
            Brand Card Maker
          </span>

          {/* Page nav */}
          <nav style={{ display: 'flex', gap: 4 }}>
            <span style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 12,
              color: '#C9A84C', padding: '6px 12px', borderRadius: 6,
              letterSpacing: '0.06em', textTransform: 'uppercase',
              backgroundColor: 'rgba(201,168,76,0.08)',
            }}>
              Brand Cards
            </span>
            <Link href="/text-card" style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 12,
              color: '#444', textDecoration: 'none', padding: '6px 12px',
              borderRadius: 6, letterSpacing: '0.06em', textTransform: 'uppercase',
            }}>
              Text Cards
            </Link>
            <Link href="/personal-letter" style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 12,
              color: '#444', textDecoration: 'none', padding: '6px 12px',
              borderRadius: 6, letterSpacing: '0.06em', textTransform: 'uppercase',
            }}>
              Personal Letter
            </Link>
          </nav>

          <span
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: 11,
              color: '#444',
              letterSpacing: '0.04em',
            }}
          >
            by Xcel360
          </span>
        </div>
        <a
          href="https://twitter.com/sir_rexpect"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 12,
            fontWeight: 700,
            color: '#555',
            textDecoration: 'none',
            letterSpacing: '0.04em',
          }}
        >
          @sir_rexpect
        </a>
      </header>

      {/* Main content */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 40,
          padding: '40px 32px',
          alignItems: 'flex-start',
          justifyContent: 'center',
          maxWidth: 1100,
          margin: '0 auto',
          width: '100%',
        }}
      >
        {/* Left: Live card preview */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontFamily: 'Syne, sans-serif',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#444',
              alignSelf: 'flex-start',
            }}
          >
            Preview
          </div>

          {/* Drop shadow wrapper */}
          <div
            style={{
              borderRadius: 4,
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0,0,0,0.7)',
            }}
          >
            <BrandCard ref={cardRef} data={data} />
          </div>

          <p
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: 11,
              color: '#333',
              margin: 0,
              textAlign: 'center',
            }}
          >
            Live preview — export at 3× resolution
          </p>
        </div>

        {/* Right: Editor panel */}
        <div
          style={{
            width: 360,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontFamily: 'Syne, sans-serif',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#444',
              marginBottom: 20,
            }}
          >
            Customize
          </div>

          <EditorPanel
            data={data}
            onChange={handleChange}
            cardRef={cardRef}
            onToast={setToast}
          />
        </div>
      </main>

      {/* Toast */}
      {toast && <Toast message={toast} onDismiss={dismissToast} />}
    </div>
  )
}
