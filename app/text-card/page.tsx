'use client'

import { useRef, useState, useCallback } from 'react'
import Link from 'next/link'
import { toPng } from 'html-to-image'
import { TextCard, TextCardData } from '@/components/TextCard'
import { STEEL } from '@/lib/steel'
import { Toast } from '@/components/Toast'
import { downloadCardPng, copyCardToClipboard, openTweetIntent } from '@/lib/exportCard'

/* ─── Background presets ─────────────────────────────────────── */
const BACKGROUNDS: { label: string; bg: string; text: string }[] = [
  { label: 'Night',  bg: '#0A0A0A', text: '#FFFFFF' },
  { label: 'Cream',  bg: '#F5F0E8', text: '#0A0A0A' },
  { label: 'Ash',    bg: '#1C1C1C', text: '#FFFFFF' },
  { label: 'Pearl',  bg: '#F8F8F8', text: '#0A0A0A' },
  { label: 'Navy',   bg: '#0F172A', text: '#FFFFFF' },
  { label: 'Stone',  bg: '#292524', text: '#FFFFFF' },
  { label: 'Steel',  bg: STEEL.paper, text: STEEL.ink },
]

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

const navBtnStyle: React.CSSProperties = {
  backgroundColor: '#1a1a1a', border: '1px solid #2e2e2e', borderRadius: 6,
  color: '#aaa', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 14,
  padding: '4px 10px', cursor: 'pointer', lineHeight: 1,
}

export default function TextCardPage() {
  const [pages, setPages]           = useState<string[]>([''])
  const [currentPage, setCurrentPage] = useState(0)
  const [displayName, setDisplayName] = useState('Johnson Alabi')
  const [handle, setHandle]         = useState('@sir_rexpect')
  const [background, setBackground] = useState('#0A0A0A')
  const [textColor, setTextColor]   = useState('#FFFFFF')
  const [fontSize, setFontSize]     = useState<'sm' | 'md' | 'lg'>('md')
  const [toast, setToast]           = useState<string | null>(null)
  const [loading, setLoading]       = useState<string | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  const cardData: TextCardData = {
    text: pages[currentPage] ?? '',
    displayName,
    handle,
    background,
    textColor,
    fontSize,
    currentPage,
    totalPages: pages.length,
    steel: background === STEEL.paper,
  }

  /* ── Page management ────────────────────────────────────────── */
  const updateCurrentText = useCallback((val: string) => {
    setPages((p) => { const copy = [...p]; copy[currentPage] = val; return copy })
  }, [currentPage])

  const addPage = useCallback(() => {
    setPages((p) => [...p, ''])
    setCurrentPage((i) => i + 1)
  }, [])

  const removePage = useCallback(() => {
    if (pages.length <= 1) return
    setPages((p) => {
      const copy = [...p]
      copy.splice(currentPage, 1)
      return copy
    })
    setCurrentPage((i) => Math.max(0, i - 1))
  }, [pages.length, currentPage])

  const goTo = useCallback((idx: number) => {
    setCurrentPage(Math.max(0, Math.min(pages.length - 1, idx)))
  }, [pages.length])

  /* ── Export ─────────────────────────────────────────────────── */
  async function handleDownload() {
    if (!cardRef.current) return
    setLoading('download')
    try {
      await downloadCardPng(cardRef.current, 'text_card.png')
      setToast('Page downloaded')
    } catch { setToast('Export failed — try again') }
    finally { setLoading(null) }
  }

  async function handleDownloadAll() {
    if (!cardRef.current || pages.length <= 1) { handleDownload(); return }
    setLoading('downloadAll')
    const original = currentPage
    try {
      for (let i = 0; i < pages.length; i++) {
        setCurrentPage(i)
        // Wait for React to re-render the new page into the ref
        await new Promise((r) => setTimeout(r, 300))
        await document.fonts.ready
        const url = await toPng(cardRef.current!, { pixelRatio: 3, cacheBust: true })
        const a = document.createElement('a')
        a.download = `text_card_${i + 1}_of_${pages.length}.png`
        a.href = url
        a.click()
        await new Promise((r) => setTimeout(r, 150))
      }
      setToast(`${pages.length} pages downloaded`)
    } catch { setToast('Export failed — try again') }
    finally { setCurrentPage(original); setLoading(null) }
  }

  async function handleCopy() {
    if (!cardRef.current) return
    setLoading('copy')
    try {
      await copyCardToClipboard(cardRef.current)
      setToast('Image copied to clipboard')
    } catch {
      try { await downloadCardPng(cardRef.current, 'text_card.png') ; setToast('Clipboard denied — downloaded instead') }
      catch { setToast('Export failed — try again') }
    }
    finally { setLoading(null) }
  }

  function handleTweet() {
    openTweetIntent(pages[currentPage]?.slice(0, 240) ?? '')
  }

  /* ── Render ─────────────────────────────────────────────────── */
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
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 12, color: '#C9A84C', padding: '6px 12px', borderRadius: 6, letterSpacing: '0.06em', textTransform: 'uppercase', backgroundColor: 'rgba(201,168,76,0.08)' }}>
              Text Cards
            </span>
            <Link href="/personal-letter" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 12, color: '#444', textDecoration: 'none', padding: '6px 12px', borderRadius: 6, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Personal Letter
            </Link>
          </nav>
        </div>
        <a href="https://twitter.com/sir_rexpect" target="_blank" rel="noopener noreferrer"
          style={{ fontFamily: 'Syne, sans-serif', fontSize: 12, fontWeight: 700, color: '#444', textDecoration: 'none' }}>
          @sir_rexpect
        </a>
      </header>

      {/* Main */}
      <main style={{ flex: 1, display: 'flex', flexWrap: 'wrap', gap: 40, padding: '40px 32px', alignItems: 'flex-start', justifyContent: 'center', maxWidth: 1100, margin: '0 auto', width: '100%' }}>

        {/* Left: preview */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <span style={{ fontSize: 11, fontFamily: 'Syne, sans-serif', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#444' }}>
              Preview
            </span>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 11, color: '#555', letterSpacing: '0.06em' }}>
              Page {currentPage + 1} of {pages.length}
            </span>
          </div>

          {/* Card */}
          <div style={{ borderRadius: 4, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.7)' }}>
            <TextCard ref={cardRef} data={cardData} />
          </div>

          {/* Page navigation dots under preview */}
          {pages.length > 1 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button onClick={() => goTo(currentPage - 1)} disabled={currentPage === 0}
                style={{ ...navBtnStyle, opacity: currentPage === 0 ? 0.3 : 1 }}>←</button>
              <div style={{ display: 'flex', gap: 5 }}>
                {pages.map((_, i) => (
                  <button key={i} onClick={() => goTo(i)} style={{
                    width: i === currentPage ? 22 : 8, height: 8, borderRadius: 4, border: 'none', padding: 0,
                    backgroundColor: i === currentPage ? '#C9A84C' : '#2e2e2e', cursor: 'pointer', transition: 'all 0.2s',
                  }} />
                ))}
              </div>
              <button onClick={() => goTo(currentPage + 1)} disabled={currentPage === pages.length - 1}
                style={{ ...navBtnStyle, opacity: currentPage === pages.length - 1 ? 0.3 : 1 }}>→</button>
            </div>
          )}

          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#333', margin: 0, textAlign: 'center' }}>
            3× resolution on export
          </p>
        </div>

        {/* Right: editor */}
        <div style={{ width: 360, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ fontSize: 11, fontFamily: 'Syne, sans-serif', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#444' }}>
            Compose
          </div>

          {/* Page controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button onClick={() => goTo(currentPage - 1)} disabled={currentPage === 0}
              style={{ ...navBtnStyle, opacity: currentPage === 0 ? 0.3 : 1 }}>←</button>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 12, color: '#888', padding: '0 4px', minWidth: 44, textAlign: 'center' }}>
              {currentPage + 1} / {pages.length}
            </span>
            <button onClick={() => goTo(currentPage + 1)} disabled={currentPage === pages.length - 1}
              style={{ ...navBtnStyle, opacity: currentPage === pages.length - 1 ? 0.3 : 1 }}>→</button>
            <div style={{ flex: 1 }} />
            <button onClick={addPage} style={{ backgroundColor: 'transparent', border: '1px solid #2e2e2e', borderRadius: 6, color: '#888', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 11, padding: '5px 10px', cursor: 'pointer', letterSpacing: '0.04em' }}>
              + Page
            </button>
            {pages.length > 1 && (
              <button onClick={removePage} title="Remove this page" style={{ backgroundColor: 'transparent', border: '1px solid #2e2e2e', borderRadius: 6, color: '#555', fontFamily: 'DM Sans, sans-serif', fontSize: 13, padding: '5px 9px', cursor: 'pointer' }}>
                ✕
              </button>
            )}
          </div>

          {/* Text area */}
          <div>
            <label style={labelStyle}>Page {currentPage + 1} Text</label>
            <textarea
              style={{ ...inputStyle, resize: 'vertical', minHeight: 160, lineHeight: 1.6 }}
              value={pages[currentPage] ?? ''}
              onChange={(e) => updateCurrentText(e.target.value)}
              placeholder="Write anything — a thought, a quote, an update…"
              onFocus={(e) => (e.target.style.borderColor = '#C9A84C')}
              onBlur={(e) => (e.target.style.borderColor = '#2e2e2e')}
            />
          </div>

          {/* Display name */}
          <div>
            <label style={labelStyle}>Display Name</label>
            <input style={inputStyle} value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Johnson Alabi"
              onFocus={(e) => (e.target.style.borderColor = '#C9A84C')}
              onBlur={(e) => (e.target.style.borderColor = '#2e2e2e')}
            />
          </div>

          {/* Handle */}
          <div>
            <label style={labelStyle}>Handle</label>
            <input style={inputStyle} value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="@sir_rexpect"
              onFocus={(e) => (e.target.style.borderColor = '#C9A84C')}
              onBlur={(e) => (e.target.style.borderColor = '#2e2e2e')}
            />
          </div>

          {/* Background */}
          <div>
            <label style={labelStyle}>Background</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {BACKGROUNDS.map(({ label, bg, text }) => {
                const active = background === bg
                return (
                  <button key={bg} onClick={() => { setBackground(bg); setTextColor(text) }}
                    style={{ padding: '10px 6px', borderRadius: 8, border: active ? '2px solid #C9A84C' : '2px solid #222', backgroundColor: active ? 'rgba(201,168,76,0.08)' : '#141414', cursor: 'pointer', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: 7 }}>
                    <div style={{ width: 14, height: 14, borderRadius: 3, backgroundColor: bg, border: '1px solid #333', flexShrink: 0 }} />
                    <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 11, color: active ? '#C9A84C' : '#777' }}>{label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Font size */}
          <div>
            <label style={labelStyle}>Text Size</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {(['sm', 'md', 'lg'] as const).map((s) => {
                const labels = { sm: 'Small', md: 'Medium', lg: 'Large' }
                const active = fontSize === s
                return (
                  <button key={s} onClick={() => setFontSize(s)}
                    style={{ flex: 1, padding: '9px 6px', borderRadius: 7, border: active ? '2px solid #C9A84C' : '2px solid #222', backgroundColor: active ? 'rgba(201,168,76,0.08)' : '#141414', color: active ? '#C9A84C' : '#666', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 11, cursor: 'pointer', transition: 'all 0.15s' }}>
                    {labels[s]}
                  </button>
                )
              })}
            </div>
          </div>

          <div style={{ height: 1, backgroundColor: '#1a1a1a' }} />

          {/* Export */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>

            {/* Primary download — smart label */}
            {pages.length > 1 ? (
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={handleDownload} disabled={!!loading}
                  style={{ flex: 1, backgroundColor: '#C9A84C', color: '#0A0A0A', border: 'none', borderRadius: 8, padding: '12px 12px', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 12, letterSpacing: '0.04em', textTransform: 'uppercase', cursor: loading ? 'wait' : 'pointer', opacity: loading ? 0.7 : 1 }}>
                  {loading === 'download' ? 'Exporting…' : '↓ This Page'}
                </button>
                <button onClick={handleDownloadAll} disabled={!!loading}
                  style={{ flex: 1, backgroundColor: '#0A0A0A', color: '#C9A84C', border: '2px solid #C9A84C', borderRadius: 8, padding: '12px 12px', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 12, letterSpacing: '0.04em', textTransform: 'uppercase', cursor: loading ? 'wait' : 'pointer', opacity: loading ? 0.7 : 1 }}>
                  {loading === 'downloadAll' ? 'Downloading…' : `↓ All ${pages.length} Pages`}
                </button>
              </div>
            ) : (
              <button onClick={handleDownload} disabled={loading === 'download'}
                style={{ backgroundColor: '#C9A84C', color: '#0A0A0A', border: 'none', borderRadius: 8, padding: '12px 20px', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 13, letterSpacing: '0.04em', textTransform: 'uppercase', cursor: loading === 'download' ? 'wait' : 'pointer', opacity: loading === 'download' ? 0.7 : 1, width: '100%' }}>
                {loading === 'download' ? 'Exporting…' : '↓ Download PNG (3×)'}
              </button>
            )}

            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={handleTweet}
                style={{ flex: 1, backgroundColor: '#000', color: '#fff', border: '1px solid #333', borderRadius: 8, padding: '10px 14px', fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                <XIcon /> Post to X
              </button>
              <button onClick={handleCopy} disabled={loading === 'copy'}
                style={{ flex: 1, backgroundColor: 'transparent', color: '#E1306C', border: '1px solid #E1306C', borderRadius: 8, padding: '10px 14px', fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 12, cursor: loading === 'copy' ? 'wait' : 'pointer', opacity: loading === 'copy' ? 0.6 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                <InstagramIcon /> {loading === 'copy' ? '…' : 'Copy for IG'}
              </button>
            </div>
          </div>
        </div>
      </main>

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </div>
  )
}

function XIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.736l7.737-8.835L1.254 2.25H8.08l4.213 5.567L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" /></svg>
}

function InstagramIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
}
