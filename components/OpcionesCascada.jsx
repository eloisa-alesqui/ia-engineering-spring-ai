'use client'

import { useState } from 'react'

// Tres sitios donde se puede fijar una opción. Gana el más cercano a la petición.
const LEVELS = [
  { key: 'yml',     name: 'application.yml',        where: 'Toda la aplicación',  color: '#888780' },
  { key: 'cliente', name: 'defaultOptions(...)',     where: 'Un ChatClient',       color: '#534AB7' },
  { key: 'peticion', name: '.options(...)',          where: 'Una sola llamada',    color: '#378ADD' },
]

const MODELS = ['gpt-5-mini', 'gpt-5']
const TEMPS = [0.0, 0.2, 0.7]

const INITIAL = {
  yml:      { on: true,  model: 'gpt-5-mini', temp: 0.7 },
  cliente:  { on: true,  model: 'gpt-5-mini', temp: 0.0 },
  peticion: { on: false, model: 'gpt-5',      temp: 0.2 },
}

function resolve(state, field) {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    const l = LEVELS[i]
    if (state[l.key].on) return { value: state[l.key][field], level: l }
  }
  return { value: null, level: null }
}

const sel = {
  fontSize: '12px',
  fontFamily: 'monospace',
  padding: '3px 6px',
  borderRadius: '5px',
  border: '1px solid #d1d5db',
  background: 'transparent',
  color: 'inherit',
}

export default function OpcionesCascada() {
  const [state, setState] = useState(INITIAL)
  const set = (key, patch) => setState(s => ({ ...s, [key]: { ...s[key], ...patch } }))

  const model = resolve(state, 'model')
  const temp = resolve(state, 'temp')

  return (
    <div style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
      <p style={{ fontSize: '12px', color: '#9ca3af', fontStyle: 'italic', marginBottom: '1rem' }}>
        Activa o desactiva cada nivel y cambia sus valores. La opción que llega al modelo es la del nivel activo más cercano a la petición.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1.25rem' }}>
        {LEVELS.map(l => {
          const s = state[l.key]
          return (
            <div key={l.key} style={{
              display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap',
              padding: '8px 12px', borderRadius: '8px',
              border: `1px solid ${s.on ? l.color : '#e5e7eb'}`,
              opacity: s.on ? 1 : 0.5,
            }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '200px', cursor: 'pointer' }}>
                <input type="checkbox" checked={s.on} onChange={e => set(l.key, { on: e.target.checked })} />
                <span style={{ fontSize: '13px', fontFamily: 'monospace', color: l.color, fontWeight: 600 }}>{l.name}</span>
              </label>
              <span style={{ fontSize: '12px', color: '#6b7280', minWidth: '120px' }}>{l.where}</span>
              <label style={{ fontSize: '12px', color: '#6b7280' }}>
                modelo{' '}
                <select value={s.model} disabled={!s.on} onChange={e => set(l.key, { model: e.target.value })} style={sel}>
                  {MODELS.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </label>
              <label style={{ fontSize: '12px', color: '#6b7280' }}>
                temperatura{' '}
                <select value={s.temp} disabled={!s.on} onChange={e => set(l.key, { temp: parseFloat(e.target.value) })} style={sel}>
                  {TEMPS.map(t => <option key={t} value={t}>{t.toFixed(1)}</option>)}
                </select>
              </label>
            </div>
          )
        })}
      </div>

      <div style={{ padding: '1rem 1.25rem', background: '#f9fafb', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
        <p style={{ fontSize: '13px', fontWeight: 500, marginBottom: '8px', color: '#374151' }}>Lo que recibe el modelo</p>
        {[['modelo', model], ['temperatura', temp]].map(([name, r]) => (
          <p key={name} style={{ fontSize: '13px', fontFamily: 'monospace', margin: '4px 0', color: '#374151' }}>
            {name}: <strong>{r.value === null ? 'el valor por defecto del proveedor' : (typeof r.value === 'number' ? r.value.toFixed(1) : r.value)}</strong>
            {r.level && <span style={{ color: r.level.color }}>{'  '}← {r.level.name}</span>}
          </p>
        ))}
      </div>
    </div>
  )
}
