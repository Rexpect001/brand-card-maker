'use client'

import { useEffect } from 'react'

interface Props {
  message: string
  onDismiss: () => void
}

export function Toast({ message, onDismiss }: Props) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 3500)
    return () => clearTimeout(timer)
  }, [onDismiss])

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 32,
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: '#1a1a1a',
        color: '#fff',
        padding: '12px 20px',
        borderRadius: 10,
        boxShadow: '0 4px 24px rgba(0,0,0,0.5)',
        fontSize: 14,
        fontFamily: 'DM Sans, sans-serif',
        fontWeight: 500,
        zIndex: 9999,
        whiteSpace: 'nowrap',
        border: '1px solid #333',
        animation: 'fadeInUp 0.2s ease',
      }}
    >
      {message}
    </div>
  )
}
