export type Template = 'A' | 'B' | 'C' | 'D' | 'E' | 'F'
export type Theme = 'gold' | 'cobalt' | 'crimson' | 'emerald' | 'electric' | 'arctic'
export type AspectRatio = '4:5' | '1:1'

export interface CardData {
  displayName: string
  handle: string
  headline: string
  photo: string | null
  template: Template
  theme: Theme
  aspectRatio: AspectRatio
}

export const THEME_COLORS: Record<Theme, string> = {
  gold: '#C9A84C',
  cobalt: '#1A56DB',
  crimson: '#B91C1C',
  emerald: '#059669',
  electric: '#7C3AED',
  arctic: '#E8E8E8',
}

export const THEME_LABELS: Record<Theme, string> = {
  gold: 'Gold',
  cobalt: 'Cobalt',
  crimson: 'Crimson',
  emerald: 'Emerald',
  electric: 'Electric',
  arctic: 'Arctic',
}

export const DEFAULT_CARD: CardData = {
  displayName: 'Jay Alabi',
  handle: '@sir_rexpect',
  headline: 'How I model steel like a PhD',
  photo: null,
  template: 'A',
  theme: 'gold',
  aspectRatio: '4:5',
}

/** Returns #0A0A0A or #FFFFFF depending on which has better contrast with `hex` */
export function getContrastColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return lum > 0.5 ? '#0A0A0A' : '#FFFFFF'
}
