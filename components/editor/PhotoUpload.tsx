'use client'

import { useRef, useState, DragEvent, ChangeEvent } from 'react'
import { cropImageToRatio } from '@/lib/cropImage'
import type { AspectRatio } from '@/lib/types'

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target?.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

interface Props {
  photo: string | null
  aspectRatio: AspectRatio
  onPhotoChange: (cropped: string, original: string) => void
}

export function PhotoUpload({ photo, aspectRatio, onPhotoChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [processing, setProcessing] = useState(false)

  async function processFile(file: File) {
    if (!file.type.startsWith('image/')) return
    setProcessing(true)
    try {
      const [cropped, original] = await Promise.all([
        cropImageToRatio(file, aspectRatio),
        fileToDataUrl(file),
      ])
      onPhotoChange(cropped, original)
    } catch (e) {
      console.error('Failed to process image', e)
    } finally {
      setProcessing(false)
    }
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) processFile(file)
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) processFile(file)
  }

  function handleDragOver(e: DragEvent<HTMLDivElement>) {
    e.preventDefault()
    setDragging(true)
  }

  function handleDragLeave() {
    setDragging(false)
  }

  return (
    <div>
      <label
        style={{
          display: 'block',
          fontSize: 11,
          fontFamily: 'Syne, sans-serif',
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: '#888',
          marginBottom: 8,
        }}
      >
        Photo
      </label>

      <div
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        style={{
          border: `2px dashed ${dragging ? '#C9A84C' : '#333'}`,
          borderRadius: 10,
          height: photo ? 100 : 72,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          overflow: 'hidden',
          backgroundColor: dragging ? 'rgba(201,168,76,0.05)' : 'transparent',
          transition: 'border-color 0.15s, background-color 0.15s',
          position: 'relative',
        }}
      >
        {processing ? (
          <span style={{ color: '#888', fontSize: 13, fontFamily: 'DM Sans, sans-serif' }}>
            Processing…
          </span>
        ) : photo ? (
          <>
            <img
              src={photo}
              alt="preview"
              style={{ height: '100%', width: '100%', objectFit: 'cover', objectPosition: 'center top' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(0,0,0,0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: 0,
                transition: 'opacity 0.15s',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = '1')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = '0')}
            >
              <span style={{ color: '#fff', fontSize: 12, fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}>
                Change photo
              </span>
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 22, marginBottom: 4 }}>↑</div>
            <span style={{ color: '#666', fontSize: 12, fontFamily: 'DM Sans, sans-serif' }}>
              Drop or click to upload
            </span>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
    </div>
  )
}
