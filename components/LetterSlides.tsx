'use client'

/**
 * Personal letter as a carousel: a steel envelope with the person's name,
 * the letter itself, and a closing slide. Every slide is a fixed 1080 × 1350.
 */
import { forwardRef, useLayoutEffect, useRef, CSSProperties, ReactNode } from 'react'
import { LetterPage } from '@/lib/paginateLetter'
import { STEEL } from '@/lib/steel'

export const SLIDE_W = 1080
export const SLIDE_H = 1350

const TEXT_LEFT = 90
const TEXT_W = 900
const FIRST_TOP = 482
const NEXT_TOP = 220
const TEXT_BOTTOM = 1236
const SALUTATION_GAP = 26
const CLOSING_H = 50
const SIGNATURE_H = 120

export const LETTER_METRICS = {
  width: TEXT_W,
  gap: 30,
  signOff: CLOSING_H + SIGNATURE_H,
  firstCapacity: TEXT_BOTTOM - FIRST_TOP - SALUTATION_GAP,
  nextCapacity: TEXT_BOTTOM - NEXT_TOP,
}

export const BODY_STYLE: CSSProperties = {
  margin: 0, fontFamily: '"DM Sans", sans-serif', fontWeight: 400, fontSize: 33, lineHeight: '50px',
  whiteSpace: 'pre-wrap', overflowWrap: 'anywhere',
}
export const SALUTATION_STYLE: CSSProperties = {
  margin: 0, fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 62, lineHeight: '68px',
  overflowWrap: 'anywhere',
}
export const SALUTATION_W = 590 // leaves room for the date on the same line

const SMALL: CSSProperties = { fontFamily: '"DM Sans", sans-serif', fontWeight: 700, fontSize: 28, lineHeight: '34px' }

const Slide = forwardRef<HTMLDivElement, { background: string; children: ReactNode }>(
  function Slide({ background, children }, ref) {
    return (
      <div ref={ref} style={{ width: SLIDE_W, height: SLIDE_H, position: 'relative', overflow: 'hidden', backgroundColor: background }}>
        {children}
      </div>
    )
  }
)

function Picture({ src, height = SLIDE_H }: { src: string; height?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" width={SLIDE_W} height={height} style={{ position: 'absolute', left: 0, top: 0, width: SLIDE_W, height, maxWidth: 'none' }} />
}

/** Headline that shrinks until it fits above the envelope. */
function Headline({ text, fontsReady, max = 98 }: { text: string; fontsReady: boolean; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.overflowWrap = 'normal'
    for (let size = max; ; size -= 4) {
      el.style.fontSize = `${size}px`
      if (size <= 42) { el.style.overflowWrap = 'anywhere'; break }
      if (el.scrollWidth <= el.clientWidth && el.scrollHeight <= 350) break
    }
  }, [text, fontsReady, max])
  return (
    <div ref={ref} style={{ position: 'absolute', left: 72, top: 146, width: 948, fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: max, lineHeight: 1.04, color: '#fff' }}>
      {text}
    </div>
  )
}

export const OpeningSlide = forwardRef<HTMLDivElement, { recipient: string; line: string; fontsReady: boolean }>(
  function OpeningSlide({ recipient, line, fontsReady }, ref) {
    return (
      <Slide ref={ref} background={STEEL.cobalt}>
        <Picture src={STEEL.envelopeFront} />
        <div style={{ ...SMALL, position: 'absolute', left: 72, top: 72, color: '#fff' }}>Johnson Alabi</div>
        <Headline text={[recipient, line].filter(Boolean).join(', ')} fontsReady={fontsReady} />
        <div style={{ ...SMALL, position: 'absolute', left: 790, top: 1267, color: '#fff' }}>Swipe</div>
        <div style={{ position: 'absolute', left: 880, top: 1256, width: 130, height: 56 }}>
          <svg viewBox="0 0 130 56" width="130" height="56" fill="none" stroke="#fff" strokeWidth="3.5">
            <path d="M74 28L87 6H112L125 28L112 50H87Z" /><circle cx="99.5" cy="28" r="11" /><path d="M36 18H62M14 28H60M36 38H62" />
          </svg>
        </div>
      </Slide>
    )
  }
)

interface PageProps {
  page: LetterPage
  index: number
  total: number
  recipient: string
  date: string
  closing: string
  signAs: string
  signature: string | null
}

export const LetterSlide = forwardRef<HTMLDivElement, PageProps>(
  function LetterSlide({ page, index, total, recipient, date, closing, signAs, signature }, ref) {
    const first = index === 0
    return (
      <Slide ref={ref} background={STEEL.paper}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: SLIDE_W, height: first ? 430 : 150, overflow: 'hidden' }}>
          <Picture src={STEEL.flap} height={430} />
        </div>
        <div style={{ position: 'absolute', left: TEXT_LEFT, top: first ? FIRST_TOP : NEXT_TOP, width: TEXT_W, color: STEEL.ink }}>
          {first && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: SALUTATION_GAP }}>
              <div style={{ ...SALUTATION_STYLE, width: SALUTATION_W, color: STEEL.cobalt }}>{recipient || 'Name'},</div>
              <div style={{ ...SMALL, fontWeight: 400, width: 290, textAlign: 'right', marginTop: 24 }}>{date}</div>
            </div>
          )}
          {page.paragraphs.map((text, i) => (
            <p key={i} style={{ ...BODY_STYLE, marginTop: i ? LETTER_METRICS.gap : 0 }}>{text}</p>
          ))}
          {page.signed && (
            <div style={{ marginTop: page.paragraphs.length ? LETTER_METRICS.gap : 0 }}>
              <div style={{ ...BODY_STYLE, height: CLOSING_H }}>{closing},</div>
              <div style={{ height: SIGNATURE_H, paddingTop: 12 }}>
                {signature
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={signature} alt={signAs} style={{ display: 'block', maxHeight: 108, maxWidth: 520 }} />
                  : <div style={{ fontFamily: '"Nothing You Could Do", cursive', fontSize: 68, lineHeight: '100px', whiteSpace: 'nowrap' }}>{signAs}</div>}
              </div>
            </div>
          )}
        </div>
        {total > 1 && (
          <div style={{ ...SMALL, position: 'absolute', right: 90, top: 1258, color: STEEL.cobalt }}>{index + 1} of {total}</div>
        )}
      </Slide>
    )
  }
)

export const ReplySlide = forwardRef<HTMLDivElement, { line: string; fontsReady: boolean }>(
  function ReplySlide({ line, fontsReady }, ref) {
    return (
      <Slide ref={ref} background={STEEL.cobalt}>
        <Picture src={STEEL.envelopeBack} />
        <Headline text={line} fontsReady={fontsReady} max={92} />
      </Slide>
    )
  }
)
