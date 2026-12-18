'use client'

import { useState } from 'react'

// Cifras ilustrativas: un turno (pregunta + respuesta) de unos 400 tokens y un resumen de unos 500
const TURNO = 400
const RESUMEN = 500
const VENTANA = 10 // turnos que se conservan
const DISPARO = 20 // turnos que disparan la compactación

function enviados(estrategia, n) {
  const previos = n - 1 // turnos anteriores que pueden viajar como historial
  if (estrategia === 0) return previos * TURNO + TURNO
  if (estrategia === 1) return Math.min(previos, VENTANA) * TURNO + TURNO
  // compactación: crece hasta DISPARO turnos visibles y vuelve a RESUMEN + VENTANA
  if (previos < DISPARO) return previos * TURNO + TURNO
  const visibles = VENTANA + ((previos - DISPARO) % (DISPARO - VENTANA))
  return RESUMEN + visibles * TURNO + TURNO
}

function llamadasResumen(n) {
  const previos = n - 1
  if (previos < DISPARO) return 0
  return 1 + Math.floor((previos - DISPARO) / (DISPARO - VENTANA))
}

const ESTRATEGIAS = [
  { name: 'Sin límite', color: '#D85A30', hint: 'Cada turno reenvía toda la conversación. El coste por llamada crece sin parar y acabarás chocando con la ventana de contexto.' },
  { name: 'Ventana fija', color: '#378ADD', hint: 'Coste por llamada plano. A cambio, lo que se dijo hace más de 10 turnos desaparece del todo para el modelo.' },
  { name: 'Compactación con resumen', color: '#1D9E75', hint: 'Diente de sierra: crece hasta 20 turnos y se compacta en un resumen más los 10 últimos. Cada compactación es una llamada extra al modelo.' },
]

const fmt = n => n.toLocaleString('es-ES')

export default function MemoriaSesionViz() {
  const [turno, setTurno] = useState(15)
  const [sel, setSel] = useState(2)

  const valores = ESTRATEGIAS.map((_, i) => enviados(i, turno))
  const acumulado = ESTRATEGIAS.map((_, i) => {
    let s = 0
    for (let t = 1; t <= turno; t++) s += enviados(i, t)
    return s
  })
  const max = Math.max(...acumulado, 1)
  const maxLlamada = Math.max(...valores, 1)

  const btn = active => ({
    fontSize: '12px', padding: '4px 10px', borderRadius: '6px', cursor: 'pointer',
    border: `1px solid ${active ? '#85B7EB' : '#e5e7eb'}`, background: active ? '#E6F1FB' : 'transparent',
  })

  const barra = (valor, maximo, color, activa) => (
    <div style={{ flex: 1, background: '#f3f4f6', borderRadius: '4px', height: '14px' }}>
      <div style={{ width: `${(valor / maximo) * 100}%`, height: '100%', borderRadius: '4px', background: color, opacity: activa ? 1 : 0.35, transition: 'width 0.2s' }} />
    </div>
  )

  return (
    <div style={{ margin: '1.5rem 0', padding: '1rem', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
        {ESTRATEGIAS.map((e, i) => (
          <button key={e.name} style={btn(i === sel)} onClick={() => setSel(i)}>{e.name}</button>
        ))}
      </div>
      <label style={{ fontSize: '13px', display: 'block', marginBottom: '12px' }}>
        Turno de la conversación: <strong>{turno}</strong>
        <input type="range" min={1} max={60} value={turno} onChange={e => setTurno(+e.target.value)} style={{ width: '100%' }} />
      </label>
      <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Tokens de entrada en esta llamada</div>
      {ESTRATEGIAS.map((e, i) => (
        <div key={e.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <span style={{ fontSize: '12px', width: '170px', color: e.color }}>{e.name}</span>
          {barra(valores[i], maxLlamada, e.color, i === sel)}
          <span style={{ fontSize: '12px', fontFamily: 'monospace', width: '70px', textAlign: 'right' }}>{fmt(valores[i])}</span>
        </div>
      ))}
      <div style={{ fontSize: '12px', color: '#6b7280', margin: '12px 0 4px' }}>Tokens de entrada acumulados en toda la conversación</div>
      {ESTRATEGIAS.map((e, i) => (
        <div key={e.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <span style={{ fontSize: '12px', width: '170px', color: e.color }}>{e.name}</span>
          {barra(acumulado[i], max, e.color, i === sel)}
          <span style={{ fontSize: '12px', fontFamily: 'monospace', width: '70px', textAlign: 'right' }}>{fmt(acumulado[i])}</span>
        </div>
      ))}
      <p style={{ fontSize: '13px', fontStyle: 'italic', color: '#6b7280', margin: '10px 0 0' }}>
        {ESTRATEGIAS[sel].hint}
        {sel === 2 && ` Llamadas de resumen hasta ahora: ${llamadasResumen(turno)}.`}
        {' '}Cifras ilustrativas: unos 400 tokens por turno.
      </p>
    </div>
  )
}
