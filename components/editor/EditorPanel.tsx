'use client'

import { RefObject } from 'react'
import { CardData, THEME_COLORS, THEME_LABELS, Template, Theme, AspectRatio } from '@/lib/types'
import { PhotoUpload } from './PhotoUpload'
import { ExportButtons } from '@/components/ExportButtons'

interface Props {
  data: CardData
  onChange: (updates: Partial<CardData>) => void
  cardRef: RefObject<HTMLDivElement>
  onToast: (msg: string) => void
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  backgroundColor: '#1a1a1a',
  border: '1px solid #2e2e2e',
  borderRadius: 8,
  padding: '10px 12px',
  color: '#f0f0f0',
  fontFamily: 'DM Sans, sans-serif',
  fontSize: 14,
  outline: 'none',
  boxSizing: 'border-box',
  transition: 'border-color 0.15s',
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 11,
  fontFamily: 'Syne, sans-serif',
  fontWeight: 700,
  letterSpacing: '0.08em',
  textTransform: 'uppercase' as const,
  color: '#666',
  marginBottom: 8,
}

const TEMPLATES: { id: Template; label: string; desc: string }[] = [
  { id: 'A', label: 'Tweet', desc: 'Dark overlay' },
  { id: 'B', label: 'Minimal', desc: 'Clean white' },
  { id: 'C', label: 'Split', desc: 'Bold half' },
  { id: 'D', label: 'Cover', desc: 'Magazine' },
  { id: 'E', label: 'Luxury', desc: 'Dark gold' },
  { id: 'F', label: 'Block', desc: 'Color pop' },
]

const THEMES = Object.entries(THEME_COLORS) as [Theme, string][]

const ASPECT_RATIOS: { id: AspectRatio; label: string }[] = [
  { id: '4:5', label: '4 : 5' },
  { id: '1:1', label: '1 : 1' },
]

export function EditorPanel({ data, onChange, cardRef, onToast }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>

      {/* Photo upload */}
      <PhotoUpload
        photo={data.photo}
        aspectRatio={data.aspectRatio}
        onPhotoChange={(photo) => onChange({ photo })}
      />

      {/* Display Name */}
      <Field label="Display Name">
        <input
          style={inputStyle}
          value={data.displayName}
          onChange={(e) => onChange({ displayName: e.target.value })}
          placeholder="Jay Alabi"
          onFocus={(e) => (e.target.style.borderColor = '#C9A84C')}
          onBlur={(e) => (e.target.style.borderColor = '#2e2e2e')}
        />
      </Field>

      {/* Handle */}
      <Field label="Handle">
        <input
          style={inputStyle}
          value={data.handle}
          onChange={(e) => onChange({ handle: e.target.value })}
          placeholder="@sir_rexpect"
          onFocus={(e) => (e.target.style.borderColor = '#C9A84C')}
          onBlur={(e) => (e.target.style.borderColor = '#2e2e2e')}
        />
      </Field>

      {/* Headline */}
      <Field label="Headline">
        <textarea
          style={{ ...inputStyle, resize: 'vertical', minHeight: 72, lineHeight: 1.5 }}
          value={data.headline}
          onChange={(e) => onChange({ headline: e.target.value })}
          placeholder="How I model steel like a PhD"
          onFocus={(e) => (e.target.style.borderColor = '#C9A84C')}
          onBlur={(e) => (e.target.style.borderColor = '#2e2e2e')}
        />
      </Field>

      {/* Template picker — 2 rows of 3 */}
      <Field label="Template">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {TEMPLATES.map(({ id, label, desc }) => {
            const active = data.template === id
            return (
              <button
                key={id}
                onClick={() => onChange({ template: id })}
                style={{
                  padding: '10px 6px',
                  borderRadius: 8,
                  border: active ? '2px solid #C9A84C' : '2px solid #222',
                  backgroundColor: active ? 'rgba(201,168,76,0.08)' : '#141414',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 13, color: active ? '#C9A84C' : '#888', marginBottom: 2 }}>
                  {label}
                </div>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: '#444' }}>
                  {desc}
                </div>
              </button>
            )
          })}
        </div>
      </Field>

      {/* Color theme — 6 swatches in a row */}
      <Field label="Color Theme">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {THEMES.map(([id, hex]) => {
            const active = data.theme === id
            return (
              <button
                key={id}
                onClick={() => onChange({ theme: id })}
                title={THEME_LABELS[id]}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  backgroundColor: hex,
                  border: active ? '2.5px solid #fff' : '2.5px solid transparent',
                  outline: active ? `2px solid ${hex}` : '2px solid transparent',
                  outlineOffset: 2,
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  padding: 0,
                  flexShrink: 0,
                }}
              />
            )
          })}
          <span style={{ fontFamily: 'Syne, sans-serif', fontSize: 11, fontWeight: 700, color: '#555', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            {THEME_LABELS[data.theme]}
          </span>
        </div>
      </Field>

      {/* Crop ratio */}
      <Field label="Photo Crop">
        <div style={{ display: 'flex', gap: 8 }}>
          {ASPECT_RATIOS.map(({ id, label }) => {
            const active = data.aspectRatio === id
            return (
              <button
                key={id}
                onClick={() => onChange({ aspectRatio: id })}
                style={{
                  padding: '8px 18px',
                  borderRadius: 6,
                  border: active ? '2px solid #C9A84C' : '2px solid #222',
                  backgroundColor: active ? 'rgba(201,168,76,0.08)' : '#141414',
                  color: active ? '#C9A84C' : '#555',
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 700,
                  fontSize: 12,
                  letterSpacing: '0.06em',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                {label}
              </button>
            )
          })}
        </div>
      </Field>

      {/* Divider */}
      <div style={{ height: 1, backgroundColor: '#1a1a1a' }} />

      {/* Export */}
      <ExportButtons cardRef={cardRef} data={data} onToast={onToast} />
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  )
}
