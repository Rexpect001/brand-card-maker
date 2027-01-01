/**
 * Turns a photo or scan of a signature into clean ink on a transparent background,
 * cropped to the writing. Runs in the browser, so the picture is never uploaded.
 */
export async function extractSignature(file: File, ink: string): Promise<string> {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const k = Math.min(1, 1200 / Math.max(img.naturalWidth, img.naturalHeight))
    const w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k))
    const make = (cw: number, ch: number) => {
      const c = document.createElement('canvas')
      c.width = cw; c.height = ch
      return [c, c.getContext('2d', { willReadFrequently: true })!] as const
    }
    const [full, ctx] = make(w, h)
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, w, h)
    ctx.drawImage(img, 0, 0, w, h)
    const px = ctx.getImageData(0, 0, w, h)

    // A tiny copy scaled back up approximates the paper, including uneven light.
    const [tiny, tctx] = make(16, Math.max(1, Math.round((16 * h) / w)))
    tctx.drawImage(full, 0, 0, tiny.width, tiny.height)
    const [, bctx] = make(w, h)
    bctx.drawImage(tiny, 0, 0, w, h)
    const paper = bctx.getImageData(0, 0, w, h).data

    const lum = (d: Uint8ClampedArray, i: number) => 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]
    const rgb = [1, 3, 5].map((i) => parseInt(ink.slice(i, i + 2), 16))
    let x0 = w, y0 = h, x1 = -1, y1 = -1
    for (let i = 0; i < px.data.length; i += 4) {
      const ratio = lum(px.data, i) / Math.max(1, lum(paper, i))
      const a = Math.min(1, Math.max(0, (0.82 - ratio) / 0.25))
      px.data[i] = rgb[0]; px.data[i + 1] = rgb[1]; px.data[i + 2] = rgb[2]; px.data[i + 3] = a * 255
      if (a > 0.5) {
        const x = (i / 4) % w, y = Math.floor(i / 4 / w)
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y)
      }
    }
    if (x1 - x0 < 8 || y1 - y0 < 4) throw new Error('No signature found')
    ctx.putImageData(px, 0, 0)
    const [out, octx] = make(x1 - x0 + 9, y1 - y0 + 9)
    octx.drawImage(full, 4 - x0, 4 - y0)
    return out.toDataURL('image/png')
  } finally {
    URL.revokeObjectURL(url)
  }
}
