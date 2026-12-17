'use client'

import { useState } from 'react'

// Respuestas de ejemplo ilustrativas: no son salidas reales de un modelo concreto
const SCENARIOS = [
  {
    name: 'Texto antes del JSON',
    respuesta: 'Aquí tienes los datos de la factura:\n{ "proveedor": "Transportes Ebro SL", "total": 1452.00, ... }',
    nativa: { capa: null, hint: 'Con salida nativa el proveedor devuelve solo JSON: este fallo no llega a producirse.' },
    prompt: { capa: 0, hint: 'El texto previo rompe el JSON. validateSchema() lo detecta y repite la llamada con el error en el prompt.' },
  },
  {
    name: 'Importe como texto',
    respuesta: '{ "proveedor": "Transportes Ebro SL", "total": "1.452,00 €", ... }',
    nativa: { capa: null, hint: 'El proveedor fuerza el tipo number del esquema: el importe llega como número.' },
    prompt: { capa: 0, hint: 'El esquema pide un number y llega un string. Lo detecta validateSchema() y reintenta.' },
  },
  {
    name: 'El total no cuadra',
    respuesta: '{ "baseImponible": 1200.00, "iva": 252.00, "total": 1542.00, ... }',
    nativa: { capa: 1, hint: 'Forma y tipos perfectos: el esquema no ve nada raro. Solo tu regla base + IVA = total lo detecta.' },
    prompt: { capa: 1, hint: 'Forma y tipos perfectos: el esquema no ve nada raro. Solo tu regla base + IVA = total lo detecta.' },
  },
  {
    name: 'NIF inventado',
    respuesta: '{ "nif": "B12345678", "camposNoEncontrados": [], ... }',
    nativa: { capa: 2, hint: 'Formato válido, cuentas correctas... y el NIF no está en el documento. Ninguna validación automática lo ve: solo cruzarlo con tu maestro de proveedores o una persona.' },
    prompt: { capa: 2, hint: 'Formato válido, cuentas correctas... y el NIF no está en el documento. Ninguna validación automática lo ve: solo cruzarlo con tu maestro de proveedores o una persona.' },
  },
]

const CAPAS = [
  { name: 'Esquema JSON', sub: 'validateSchema()', color: '#378ADD' },
  { name: 'Reglas de negocio', sub: 'Bean Validation y tu código', color: '#1D9E75' },
  { name: 'Contraste con la realidad', sub: 'maestro de datos o revisión', color: '#D85A30' },
]

export default function CapasValidacionViz() {
  const [scIdx, setScIdx] = useState(0)
  const [nativa, setNativa] = useState(false)
  const sc = SCENARIOS[scIdx]
  const r = nativa ? sc.nativa : sc.prompt

  const btn = active => ({
    fontSize: '12px',
    padding: '4px 10px',
    borderRadius: '6px',
    border: `1px solid ${active ? '#85B7EB' : '#e5e7eb'}`,
    background: active ? '#E6F1FB' : 'transparent',
    cursor: 'pointer',
  })

  return (
    <div style={{ margin: '1.5rem 0', padding: '1rem', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        {SCENARIOS.map((s, i) => (
          <button key={s.name} style={btn(i === scIdx)} onClick={() => setScIdx(i)}>{s.name}</button>
        ))}
      </div>
      <label style={{ fontSize: '13px', display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '10px' }}>
        <input type="checkbox" checked={nativa} onChange={e => setNativa(e.target.checked)} />
        Salida nativa del proveedor (useProviderStructuredOutput)
      </label>
      <pre style={{ fontSize: '12px', background: '#f6f7f9', padding: '8px 10px', borderRadius: '6px', whiteSpace: 'pre-wrap', margin: '0 0 12px' }}>
        {sc.respuesta}
      </pre>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {CAPAS.map((c, i) => {
          const pasa = r.capa === null || i < r.capa
          const atrapa = r.capa === i
          const noLlega = r.capa !== null && i > r.capa
          return (
            <div key={c.name} style={{
              flex: '1 1 160px',
              minWidth: 0,
              padding: '8px 10px',
              borderRadius: '6px',
              border: `1px solid ${atrapa ? c.color : '#e5e7eb'}`,
              background: atrapa ? c.color + '1A' : 'transparent',
              opacity: noLlega ? 0.45 : 1,
            }}>
              <div style={{ fontSize: '13px', fontWeight: 600, color: c.color }}>{c.name}</div>
              <div style={{ fontSize: '11px', color: '#6b7280', marginBottom: '6px' }}>{c.sub}</div>
              <div style={{ fontSize: '13px' }}>
                {r.capa === null ? 'Nada que detectar' : atrapa ? 'Lo detecta aquí' : pasa ? 'Pasa sin problema' : 'No hace falta llegar'}
              </div>
            </div>
          )
        })}
      </div>
      <p style={{ fontSize: '13px', fontStyle: 'italic', color: '#6b7280', margin: '10px 0 0' }}>{r.hint}</p>
    </div>
  )
}
