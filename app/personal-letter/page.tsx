'use client'

import { useEffect, useMemo, useRef, useState, ReactNode, CSSProperties } from 'react'
import Link from 'next/link'
import { toPng } from 'html-to-image'
import {
  OpeningSlide, LetterSlide, ReplySlide, SLIDE_W, SLIDE_H,
  LETTER_METRICS, BODY_STYLE, SALUTATION_STYLE, SALUTATION_W,
} from '@/components/LetterSlides'
import { Toast } from '@/components/Toast'
import { paginateLetter, LetterPage } from '@/lib/paginateLetter'
import { extractSignature } from '@/lib/signature'
import { STEEL } from '@/lib/steel'

const CLOSINGS = ['Warmly', 'Sincerely', 'With Pride', 'Yours truly', 'In celebration']
const SIGNATURE_KEY = 'letter-signature'
const PREVIEW = 0.3
const MAX_SLIDES = 20 // Instagram's limit for one post

const labelStyle: CSSProperties = {
  display: 'block', fontSize: 11, fontFamily: 'Syne, sans-serif', fontWeight: 700,
  letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8a8a8a', marginBottom: 8,
}
const inputStyle: CSSProperties = {
  width: '100%', backgroundColor: '#1a1a1a', border: '1px solid #2e2e2e',
  borderRadius: 8, padding: '10px 12px', color: '#f0f0f0',
  fontFamily: 'DM Sans, sans-serif', fontSize: 14, boxSizing: 'border-box',
}
const smallButton: CSSProperties = {
  backgroundColor: 'transparent', border: '1px solid #2e2e2e', borderRadius: 6, color: '#aaa',
  fontFamily: 'DM Sans, sans-serif', fontSize: 12, padding: '6px 10px', cursor: 'pointer',
}
const navLink: CSSProperties = {
  fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 12, color: '#444', textDecoration: 'none',
  padding: '6px 12px', borderRadius: 6, letterSpacing: '0.06em', textTransform: 'uppercase',
}

function todayFormatted() {
  return new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

function slug(name: string) {
  return name.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'letter'
}

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms))

export default function PersonalLetterPage() {
  const [recipientName, setRecipientName] = useState('')
  const [opening, setOpening]     = useState('I made you a letter.')
  const [body, setBody]           = useState('')
  const [closing, setClosing]     = useState('Warmly')
  const [date, setDate]           = useState('')
  const [signAs, setSignAs]       = useState('Johnson')
  const [signature, setSignature] = useState<string | null>(null)
  const [reply, setReply]         = useState('Write back. Paper is fine.')
  const [fontsReady, setFontsReady] = useState(false)
  const [pages, setPages]   = useState<LetterPage[]>([{ paragraphs: [], signed: true }])
  const [toast, setToast]   = useState<string | null>(null)
  const [busy, setBusy]     = useState<string | null>(null)
  const probeRef = useRef<HTMLDivElement>(null)
  const slideRefs = useRef<Record<string, HTMLDivElement | null>>({})

  useEffect(() => {
    setDate(todayFormatted()) // set here, not at build time
    try { setSignature(localStorage.getItem(SIGNATURE_KEY)) } catch { /* storage unavailable */ }
    Promise.all([
      document.fonts.load('400 33px "DM Sans"'), document.fonts.load('800 98px Syne'),
      document.fonts.load('400 68px "Nothing You Could Do"'),
    ]).catch(() => {}).then(() => setFontsReady(true))
  }, [])

  const recipient = recipientName.trim()

  // Split the letter with real text measurements.
  useEffect(() => {
    const probe = probeRef.current
    if (!probe) return
    const [text, name] = Array.from(probe.children) as HTMLElement[]
    name.textContent = `${recipient || 'Name'},`
    const cache = new Map<string, number>()
    setPages(paginateLetter({
      body: body || 'Your letter will appear here.',
      measure: (t) => {
        if (!cache.has(t)) { text.textContent = t; cache.set(t, text.offsetHeight) }
        return cache.get(t)!
      },
      firstCapacity: LETTER_METRICS.firstCapacity - name.offsetHeight,
      nextCapacity: LETTER_METRICS.nextCapacity,
      gap: LETTER_METRICS.gap,
      signOff: LETTER_METRICS.signOff,
    }))
  }, [body, recipient, fontsReady])

  const slides = useMemo(() => {
    const ref = (key: string) => (el: HTMLDivElement | null) => { slideRefs.current[key] = el }
    const list: { key: string; label: string; node: ReactNode }[] = [
      { key: 'opening', label: 'Opening', node: <OpeningSlide ref={ref('opening')} recipient={recipient || 'Name'} line={opening.trim()} fontsReady={fontsReady} /> },
    ]
    pages.forEach((page, i) => {
      const key = pages.length > 1 ? `letter-${i + 1}` : 'letter'
      list.push({
        key, label: pages.length > 1 ? `Letter, page ${i + 1}` : 'Letter',
        node: <LetterSlide ref={ref(key)} page={page} index={i} total={pages.length} recipient={recipient} date={date} closing={closing} signAs={signAs} signature={signature} />,
      })
    })
    list.push({ key: 'reply', label: 'Closing', node: <ReplySlide ref={ref('reply')} line={reply.trim()} fontsReady={fontsReady} /> })
    return list
  }, [recipient, opening, pages, date, closing, signAs, signature, reply, fontsReady])

  async function render(key: string) {
    const el = slideRefs.current[key]
    if (!el) throw new Error(`Missing slide ${key}`)
    await document.fonts.ready
    return toPng(el, { pixelRatio: 2, width: SLIDE_W, height: SLIDE_H })
  }

  async function download(indexes: number[]) {
    setBusy('download')
    try {
      for (const i of indexes) {
        const a = document.createElement('a')
        a.href = await render(slides[i].key)
        a.download = `${slug(recipient)}-${String(i + 1).padStart(2, '0')}-${slides[i].key}.png`
        a.click()
        await pause(200) // browsers drop downloads that start too close together
      }
      setToast(indexes.length > 1 ? `${indexes.length} slides downloaded` : 'Slide downloaded')
    } catch (e) { console.error(e); setToast('Export failed. Please try again.') }
    finally { setBusy(null) }
  }

  async function copy(i: number) {
    setBusy('copy')
    try {
      const blob = render(slides[i].key).then((url) => fetch(url)).then((r) => r.blob())
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
      setToast('Slide copied')
    } catch (e) { console.error(e); setToast('Copy was blocked. Use Download instead.') }
    finally { setBusy(null) }
  }

  async function handleSignature(file: File | undefined) {
    if (!file) return
    try {
      const png = await extractSignature(file, STEEL.ink)
      setSignature(png)
      try { localStorage.setItem(SIGNATURE_KEY, png); setToast('Signature saved in this browser') }
      catch { setToast('Signature added, but this browser could not save it') }
    } catch { setToast('No signature found. Use dark ink on plain, light paper.') }
  }

  function clearSignature() {
    setSignature(null)
    try { localStorage.removeItem(SIGNATURE_KEY) } catch { /* storage unavailable */ }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0d0d0d', display: 'flex', flexDirection: 'column' }}>
      <header style={{ borderBottom: '1px solid #1e1e1e', padding: '16px 32px', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 24 }}>
          <span style={{ fontFamily: '"Bebas Neue", cursive', fontSize: 20, letterSpacing: '0.06em', color: '#C9A84C' }}>Brand Card Maker</span>
          <nav style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            <Link href="/" style={navLink}>Brand Cards</Link>
            <Link href="/text-card" style={navLink}>Text Cards</Link>
            <span style={{ ...navLink, color: '#C9A84C', backgroundColor: 'rgba(201,168,76,0.08)' }}>Personal Letter</span>
          </nav>
        </div>
        <a href="https://twitter.com/sir_rexpect" target="_blank" rel="noopener noreferrer"
          style={{ fontFamily: 'Syne, sans-serif', fontSize: 12, fontWeight: 700, color: '#444', textDecoration: 'none' }}>
          @sir_rexpect
        </a>
      </header>

      <main style={{ flex: 1, display: 'flex', flexWrap: 'wrap', gap: 40, padding: '40px 18px', alignItems: 'flex-start', justifyContent: 'center', maxWidth: 1480, margin: '0 auto', width: '100%' }}>

        {/* Slides */}
        <section style={{ flex: '1 1 324px', minWidth: 0 }}>
          <div style={labelStyle}>{slides.length} slides, in posting order</div>
          {slides.length > MAX_SLIDES && (
            <p role="alert" style={{ fontSize: 14, color: '#FFB4A2', margin: '0 0 12px' }}>
              Instagram takes up to {MAX_SLIDES} slides in one post. Shorten the letter or send it in two parts.
            </p>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
            {slides.map((s, i) => (
              <figure key={s.key} style={{ margin: 0, width: SLIDE_W * PREVIEW }}>
                <div style={{ width: SLIDE_W * PREVIEW, height: SLIDE_H * PREVIEW, overflow: 'hidden' }}>
                  <div style={{ width: SLIDE_W, height: SLIDE_H, transform: `scale(${PREVIEW})`, transformOrigin: '0 0' }}>{s.node}</div>
                </div>
                <figcaption style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, fontSize: 13, color: '#aaa' }}>
                  <span style={{ flex: 1 }}>{i + 1}. {s.label}</span>
                  <button style={smallButton} disabled={!!busy} onClick={() => copy(i)} aria-label={`Copy slide ${i + 1}`}>Copy</button>
                  <button style={smallButton} disabled={!!busy} onClick={() => download([i])} aria-label={`Download slide ${i + 1}`}>Download</button>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Editor */}
        <section style={{ flex: '0 1 360px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Field id="to" label="To">
            <input id="to" style={inputStyle} value={recipientName} onChange={(e) => setRecipientName(e.target.value)} placeholder="Recipient name" />
          </Field>
          <Field id="opening" label="Opening line, after their name">
            <input id="opening" style={inputStyle} value={opening} onChange={(e) => setOpening(e.target.value)} />
          </Field>
          <Field id="body" label="Letter">
            <textarea id="body" style={{ ...inputStyle, resize: 'vertical', minHeight: 260, lineHeight: 1.7 }} value={body}
              onChange={(e) => setBody(e.target.value)} placeholder="Write or paste your letter. Leave an empty line between paragraphs." />
          </Field>
          <div>
            <div style={labelStyle}>Closing</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {CLOSINGS.map((c) => {
                const active = closing === c
                return (
                  <button key={c} onClick={() => setClosing(c)} aria-pressed={active} style={{
                    padding: '7px 14px', borderRadius: 20, border: `2px solid ${active ? '#C9A84C' : '#222'}`,
                    backgroundColor: active ? 'rgba(201,168,76,0.08)' : '#141414', color: active ? '#C9A84C' : '#8a8a8a',
                    fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 11, cursor: 'pointer',
                  }}>{c}</button>
                )
              })}
            </div>
          </div>
          <Field id="sign" label="Signature">
            {signature ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ flex: 1, backgroundColor: STEEL.paper, borderRadius: 8, padding: 10 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={signature} alt="Your signature" style={{ display: 'block', maxHeight: 48, maxWidth: '100%' }} />
                </div>
                <button style={smallButton} onClick={clearSignature}>Remove</button>
              </div>
            ) : (
              <input id="sign" style={inputStyle} value={signAs} onChange={(e) => setSignAs(e.target.value)} />
            )}
            <label style={{ display: 'block', fontSize: 13, color: '#aaa', marginTop: 10 }}>
              {signature ? 'Replace it with another photo' : 'Or use a photo of your real signature, dark ink on plain paper'}
              <input id="signature-file" type="file" accept="image/png,image/jpeg,image/webp" style={{ display: 'block', marginTop: 6, maxWidth: '100%', fontSize: 13 }}
                onChange={(e) => { handleSignature(e.target.files?.[0]); e.target.value = '' }} />
            </label>
          </Field>
          <Field id="date" label="Date">
            <input id="date" style={inputStyle} value={date} onChange={(e) => setDate(e.target.value)} />
          </Field>
          <Field id="reply" label="Last slide">
            <input id="reply" style={inputStyle} value={reply} onChange={(e) => setReply(e.target.value)} />
          </Field>
          <button id="download-all" onClick={() => download(slides.map((_, i) => i))} disabled={!!busy || !recipient || !body.trim()}
            style={{ backgroundColor: '#C9A84C', color: '#0A0A0A', border: 'none', borderRadius: 8, padding: '14px 20px', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 14, cursor: busy ? 'wait' : 'pointer', opacity: busy || !recipient || !body.trim() ? 0.5 : 1 }}>
            {busy === 'download' ? 'Exporting…' : `Download all ${slides.length} slides`}
          </button>
          {(!recipient || !body.trim()) && <p style={{ margin: '-10px 0 0', fontSize: 13, color: '#aaa' }}>Add a name and a letter to download.</p>}
        </section>
      </main>

      {/* Hidden copies of the text styles, used only for measuring */}
      <div ref={probeRef} aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, overflow: 'hidden', visibility: 'hidden' }}>
        <div style={{ ...BODY_STYLE, width: LETTER_METRICS.width }} />
        <div style={{ ...SALUTATION_STYLE, width: SALUTATION_W }} />
      </div>

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </div>
  )
}

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return <div><label htmlFor={id} style={labelStyle}>{label}</label>{children}</div>
}
