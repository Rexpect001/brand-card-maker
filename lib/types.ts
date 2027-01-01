export type Template = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H'
export type Theme = 'gold' | 'cobalt' | 'crimson' | 'emerald' | 'electric' | 'arctic' | 'onyx'
export type AspectRatio = '4:5' | '1:1' | '16:9' | '9:16' | '1.91:1'

export interface CardData {
  displayName: string
  handle: string
  headline: string
  photo: string | null         // cropped to current aspectRatio
  originalPhoto: string | null // full uncropped source, for re-crop on ratio change
  template: Template
  theme: Theme
  aspectRatio: AspectRatio
}

export interface PlatformPreset {
  label: string
  sub: string       // shown under label, e.g. "4 : 5"
  ratio: AspectRatio
}

export const PLATFORM_PRESETS: PlatformPreset[] = [
  { label: 'Instagram', sub: '4 : 5',    ratio: '4:5' },
  { label: 'Square',    sub: '1 : 1',    ratio: '1:1' },
  { label: 'LinkedIn',  sub: '1.91 : 1', ratio: '1.91:1' },
  { label: 'Twitter',   sub: '16 : 9',   ratio: '16:9' },
  { label: 'Story',     sub: '9 : 16',   ratio: '9:16' },
]

export const THEME_COLORS: Record<Theme, string> = {
  gold: '#C9A84C',
  cobalt: '#1A56DB',
  crimson: '#B91C1C',
  emerald: '#059669',
  electric: '#7C3AED',
  arctic: '#E8E8E8',
  onyx: '#0A0A0A',
}

export const THEME_LABELS: Record<Theme, string> = {
  gold: 'Gold',
  cobalt: 'Cobalt',
  crimson: 'Crimson',
  emerald: 'Emerald',
  electric: 'Electric',
  arctic: 'Arctic',
  onyx: 'Onyx',
}

export const DEFAULT_CARD: CardData = {
  displayName: 'Johnson Alabi',
  handle: '@sir_rexpect',
  headline: 'How I model steel like a PhD',
  photo: null,
  originalPhoto: null,
  template: 'A',
  theme: 'gold',
  aspectRatio: '4:5',
}

/** Returns #0A0A0A or #FFFFFF based on which contrasts better with `hex` */
export function getContrastColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return lum > 0.5 ? '#0A0A0A' : '#FFFFFF'
}
