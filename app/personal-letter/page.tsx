'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { toPng } from 'html-to-image'
import LetterCard, { LetterCardData } from '@/components/LetterCard'
import { Toast } from '@/components/Toast'
import { copyCardToClipboard } from '@/lib/exportCard'

const CLOSINGS = ['Warmly', 'Sincerely', 'With Pride', 'Yours truly', 'In celebration']

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 11, fontFamily: 'Syne, sans-serif', fontWeight: 700,
  letterSpacing: '0.08em', textTransform: 'uppercase', color: '#666', marginBottom: 8,
}

const inputStyle: React.CSSProperties = {
  width: '100%', backgroundColor: '#1a1a1a', border: '1px solid #2e2e2e',
  borderRadius: 8, padding: '10px 12px', color: '#f0f0f0',
  fontFamily: 'DM Sans, sans-serif', fontSize: 14, outline: 'none',
  boxSizing: 'border-box', transition: 'border-color 0.15s',
}

function todayFormatted() {
  return new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function PersonalLetterPage() {
  const [recipientName, setRecipientName] = useState('')
  const [body, setBody]       = useState('')
  const [closing, setClosing] = useState('Warmly')
  const [date, setDate]       = useState(todayFormatted)
  const [toast, setToast]     = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const letterData: LetterCardData = { recipientName, body, closing, date }

  async function handleDownload() {
    if (!cardRef.current) return
    setLoading(true)
    try {
      await document.fonts.ready
      const url = await toPng(cardRef.current, { pixelRatio: 3, cacheBust: true })
      const a = document.createElement('a')
      a.download = 'personal_letter.png'
      a.href = url
      a.click()
      setToast('Letter downloaded')
    } catch { setToast('Export failed — try again') }
    finally { setLoading(false) }
  }

  async function handleCopy() {
    if (!cardRef.current) return
    try {
      await copyCardToClipboard(cardRef.current)
      setToast('Image copied to clipboard')
    } catch {
      try { await handleDownload(); setToast('Clipboard denied — downloaded instead') }
      catch { setToast('Export failed — try again') }
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0d0d0d', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <header style={{ borderBottom: '1px solid #1e1e1e', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <span style={{ fontFamily: '"Bebas Neue", cursive', fontSize: 20, letterSpacing: '0.06em', color: '#C9A84C' }}>
            Brand Card Maker
          </span>
          <nav style={{ display: 'flex', gap: 4 }}>
            <Link href="/" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 12, color: '#444', textDecoration: 'none', padding: '6px 12px', borderRadius: 6, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Brand Cards
            </Link>
            <Link href="/text-card" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 12, color: '#444', textDecoration: 'none', padding: '6px 12px', borderRadius: 6, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Text Cards
            </Link>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 12, color: '#C9A84C', padding: '6px 12px', borderRadius: 6, letterSpacing: '0.06em', textTransform: 'uppercase', backgroundColor: 'rgba(201,168,76,0.08)' }}>
              Personal Letter
            </span>
          </nav>
        </div>
        <a href="https://twitter.com/sir_rexpect" target="_blank" rel="noopener noreferrer"
          style={{ fontFamily: 'Syne, sans-serif', fontSize: 12, fontWeight: 700, color: '#444', textDecoration: 'none' }}>
          @sir_rexpect
        </a>
      </header>

      {/* Main */}
      <main style={{ flex: 1, display: 'flex', flexWrap: 'wrap', gap: 40, padding: '40px 32px', alignItems: 'flex-start', justifyContent: 'center', maxWidth: 1200, margin: '0 auto', width: '100%' }}>

        {/* Left: preview */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <span style={{ alignSelf: 'flex-start', fontSize: 11, fontFamily: 'Syne, sans-serif', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#444' }}>
            Preview
          </span>
          <div style={{ borderRadius: 4, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.7)' }}>
            <LetterCard ref={cardRef} data={letterData} />
          </div>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#333', margin: 0 }}>
            3× resolution on export
          </p>
        </div>

        {/* Right: editor */}
        <div style={{ width: 360, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ fontSize: 11, fontFamily: 'Syne, sans-serif', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#444' }}>
            Compose Letter
          </div>

          {/* Recipient */}
          <div>
            <label style={labelStyle}>To</label>
            <input style={inputStyle} value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="Recipient name"
              onFocus={(e) => (e.target.style.borderColor = '#C9A84C')}
              onBlur={(e) => (e.target.style.borderColor = '#2e2e2e')}
            />
          </div>

          {/* Letter body */}
          <div>
            <label style={labelStyle}>Letter</label>
            <textarea
              style={{ ...inputStyle, resize: 'vertical', minHeight: 220, lineHeight: 1.7 }}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your letter here…"
              onFocus={(e) => (e.target.style.borderColor = '#C9A84C')}
              onBlur={(e) => (e.target.style.borderColor = '#2e2e2e')}
            />
          </div>

          {/* Closing */}
          <div>
            <label style={labelStyle}>Closing</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {CLOSINGS.map((c) => {
                const active = closing === c
                return (
                  <button key={c} onClick={() => setClosing(c)} style={{
                    padding: '7px 14px', borderRadius: 20,
                    border: active ? '2px solid #C9A84C' : '2px solid #222',
                    backgroundColor: active ? 'rgba(201,168,76,0.08)' : '#141414',
                    color: active ? '#C9A84C' : '#666',
                    fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 11,
                    cursor: 'pointer', transition: 'all 0.15s', letterSpacing: '0.04em',
                  }}>
                    {c}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Date */}
          <div>
            <label style={labelStyle}>Date</label>
            <input style={inputStyle} value={date}
              onChange={(e) => setDate(e.target.value)}
              onFocus={(e) => (e.target.style.borderColor = '#C9A84C')}
              onBlur={(e) => (e.target.style.borderColor = '#2e2e2e')}
            />
          </div>

          <div style={{ height: 1, backgroundColor: '#1a1a1a' }} />

          {/* Export */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button onClick={handleDownload} disabled={loading}
              style={{ backgroundColor: '#C9A84C', color: '#0A0A0A', border: 'none', borderRadius: 8, padding: '12px 20px', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 13, letterSpacing: '0.04em', textTransform: 'uppercase', cursor: loading ? 'wait' : 'pointer', opacity: loading ? 0.7 : 1, width: '100%' }}>
              {loading ? 'Exporting…' : '↓ Download PNG (3×)'}
            </button>
            <button onClick={handleCopy}
              style={{ backgroundColor: 'transparent', color: '#E1306C', border: '1px solid #E1306C', borderRadius: 8, padding: '10px 14px', fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <InstagramIcon /> Copy for IG
            </button>
          </div>
        </div>
      </main>

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </div>
  )
}

function InstagramIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
}
