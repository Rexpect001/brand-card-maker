import { toPng } from 'html-to-image'

async function waitForFonts(): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready
  }
  await new Promise((r) => setTimeout(r, 100))
}

export async function downloadCardPng(element: HTMLElement, filename = 'brand_card.png'): Promise<void> {
  await waitForFonts()
  const dataUrl = await toPng(element, {
    pixelRatio: 3,
    cacheBust: true,
    skipFonts: false,
  })
  const link = document.createElement('a')
  link.download = filename
  link.href = dataUrl
  link.click()
}

export async function copyCardToClipboard(element: HTMLElement): Promise<void> {
  await waitForFonts()
  const dataUrl = await toPng(element, {
    pixelRatio: 3,
    cacheBust: true,
    skipFonts: false,
  })
  const response = await fetch(dataUrl)
  const blob = await response.blob()
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
}

export function openTweetIntent(headline: string): void {
  const text = encodeURIComponent(headline)
  window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank')
}
