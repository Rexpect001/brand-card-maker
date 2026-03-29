import type { AspectRatio } from './types'

/**
 * Parses "W:H" strings like "4:5", "16:9", "1.91:1", "9:16"
 * and returns the numeric ratio (width / height).
 */
function parseRatio(ratio: AspectRatio): number {
  const [w, h] = ratio.split(':').map(parseFloat)
  return w / h
}

/**
 * Center-crops an uploaded File to the target aspect ratio without any
 * stretching or distortion. Returns a JPEG data URL (quality 0.95, max 1600px wide).
 */
export async function cropImageToRatio(
  file: File,
  ratio: AspectRatio
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const objectUrl = URL.createObjectURL(file)

    img.onload = () => {
      const targetRatio = parseRatio(ratio)
      const srcRatio = img.width / img.height

      let sx: number, sy: number, sw: number, sh: number

      if (srcRatio > targetRatio) {
        // Source is wider than target — crop left and right equally
        sh = img.height
        sw = sh * targetRatio
        sx = (img.width - sw) / 2
        sy = 0
      } else {
        // Source is taller than target — crop top and bottom equally
        sw = img.width
        sh = sw / targetRatio
        sx = 0
        sy = (img.height - sh) / 2
      }

      // Output at native crop size, capped at 1600px on the longer side
      const maxPx = 1600
      const scale = Math.min(1, maxPx / Math.max(sw, sh))
      const outputWidth = Math.round(sw * scale)
      const outputHeight = Math.round(sh * scale)

      const canvas = document.createElement('canvas')
      canvas.width = outputWidth
      canvas.height = outputHeight

      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outputWidth, outputHeight)
      URL.revokeObjectURL(objectUrl)
      resolve(canvas.toDataURL('image/jpeg', 0.95))
    }

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl)
      reject(new Error('Failed to load image'))
    }

    img.src = objectUrl
  })
}

/**
 * Re-crops an already-loaded data URL to a new aspect ratio.
 * Used when the user switches platform presets after uploading.
 */
export async function cropDataUrlToRatio(
  dataUrl: string,
  ratio: AspectRatio
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()

    img.onload = () => {
      const targetRatio = parseRatio(ratio)
      const srcRatio = img.width / img.height

      let sx: number, sy: number, sw: number, sh: number

      if (srcRatio > targetRatio) {
        sh = img.height
        sw = sh * targetRatio
        sx = (img.width - sw) / 2
        sy = 0
      } else {
        sw = img.width
        sh = sw / targetRatio
        sx = 0
        sy = (img.height - sh) / 2
      }

      const maxPx = 1600
      const scale = Math.min(1, maxPx / Math.max(sw, sh))
      const outputWidth = Math.round(sw * scale)
      const outputHeight = Math.round(sh * scale)

      const canvas = document.createElement('canvas')
      canvas.width = outputWidth
      canvas.height = outputHeight
      canvas.getContext('2d')!.drawImage(img, sx, sy, sw, sh, 0, 0, outputWidth, outputHeight)
      resolve(canvas.toDataURL('image/jpeg', 0.95))
    }

    img.onerror = () => reject(new Error('Failed to re-crop image'))
    img.src = dataUrl
  })
}
