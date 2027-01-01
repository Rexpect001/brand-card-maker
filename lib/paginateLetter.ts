/**
 * Splits a letter across carousel slides.
 * Heights come from a `measure` callback, so the result matches the real fonts.
 */
export interface LetterPage {
  paragraphs: string[]
  signed: boolean // true on the page that carries the closing and signature
}

interface Options {
  body: string
  measure: (text: string) => number
  firstCapacity: number // room for text on page 1, below the salutation
  nextCapacity: number
  gap: number           // space between paragraphs
  signOff: number       // height of the closing and signature
}

const MIN_WORDS = 18 // never leave fewer words than this (over one line) on either side of a split

/** Cuts `text` at the longest word boundary that still fits in `room`. */
function splitToFit(text: string, room: number, measure: Options['measure'], force: boolean): [string, string] | null {
  const words = Array.from(text.matchAll(/\s+/g), (m) => m.index!).filter((i) => i > 0)
  const longest = (cuts: number[]) => {
    let lo = 0, hi = cuts.length
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (measure(text.slice(0, cuts[mid])) <= room) lo = mid + 1
      else hi = mid
    }
    return lo
  }
  let n = longest(words)
  if (n >= MIN_WORDS) {
    const left = words.length + 1 - n
    if (left < MIN_WORDS) n = Math.max(MIN_WORDS, words.length + 1 - MIN_WORDS)
    const cut = words[n - 1]
    return [text.slice(0, cut).trimEnd(), text.slice(cut).trimStart()]
  }
  if (!force) return null
  // Text with few or no spaces (a long link, some languages): cut between characters.
  const chars: number[] = []
  let at = 0
  for (const ch of Array.from(text)) chars.push((at += ch.length))
  const cut = chars[Math.max(0, longest(chars) - 1)]
  return [text.slice(0, cut), text.slice(cut).trimStart()]
}

export function paginateLetter({ body, measure, firstCapacity, nextCapacity, gap, signOff }: Options): LetterPage[] {
  const queue = body.replace(/\r\n/g, '\n').split(/\n[ \t]*\n\s*/).map((p) => p.trim()).filter(Boolean)
  const pages: string[][] = [[]]
  let used = 0
  const capacity = () => (pages.length === 1 ? firstCapacity : nextCapacity)
  const page = () => pages[pages.length - 1]
  const place = (text: string) => { used += (page().length ? gap : 0) + measure(text); page().push(text) }
  const turn = () => { pages.push([]); used = 0 }

  while (queue.length) {
    const text = queue.shift()!
    const room = capacity() - used - (page().length ? gap : 0)
    if (measure(text) <= room) { place(text); continue }
    const parts = splitToFit(text, room, measure, page().length === 0)
    if (!parts) { turn(); queue.unshift(text); continue }
    place(parts[0])
    turn()
    if (parts[1]) queue.unshift(parts[1])
  }

  if (used + gap + signOff > capacity() && page().length) {
    // Take some of the letter along, so the signature never sits alone on a slide.
    const last = page().pop()!
    let carry = last
    const cuts = Array.from(last.matchAll(/\s+/g), (m) => m.index!)
    if (page().length === 0 || measure(last) + gap + signOff > nextCapacity) {
      if (cuts.length > 30) {
        const cut = cuts[cuts.length - 24]
        page().push(last.slice(0, cut).trimEnd())
        carry = last.slice(cut).trimStart()
      } else if (page().length === 0) {
        page().push(last)
        carry = ''
      }
    }
    turn()
    if (carry) place(carry)
  }
  return pages.map((paragraphs, i) => ({ paragraphs, signed: i === pages.length - 1 }))
}
