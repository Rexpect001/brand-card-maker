import type { AspectRatio } from './types'

/**
 * Center-crops an uploaded File to the target aspect ratio
 * and returns a data URL (JPEG, 0.95 quality, max 1200px wide).
 */
export async function cropImageToRatio(
  file: File,
  ratio: AspectRatio
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const objectUrl = URL.createObjectURL(file)

    img.onload = () => {
      const [rw, rh] = ratio === '4:5' ? [4, 5] : [1, 1]
      const targetRatio = rw / rh
      const srcRatio = img.width / img.height

      let sx: number, sy: number, sw: number, sh: number

      if (srcRatio > targetRatio) {
        // Wider than target — crop left/right
        sh = img.height
        sw = sh * targetRatio
        sx = (img.width - sw) / 2
        sy = 0
      } else {
        // Taller than target — crop top/bottom
        sw = img.width
        sh = sw / targetRatio
        sx = 0
        sy = (img.height - sh) / 2
      }

      const outputWidth = Math.min(sw, 1200)
      const outputHeight = Math.round(outputWidth / targetRatio)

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
