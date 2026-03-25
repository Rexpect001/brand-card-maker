import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Brand Card Maker — Xcel360',
  description:
    'Generate personal brand cards styled like tweet overlays on your photo. By Jay Alabi & Xcel360.',
  openGraph: {
    title: 'Brand Card Maker',
    description: 'Create your personal brand card in under 60 seconds.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
