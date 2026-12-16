'use client'

import { useEffect, useRef, useState } from 'react'

const RESPUESTA = 'El seguro a terceros cubre los daños que causes a otras personas o vehículos, pero no los de tu propio coche. El seguro a todo riesgo cubre además los daños de tu vehículo, incluso cuando el accidente es culpa tuya. La diferencia de precio depende sobre todo de la antigüedad y el valor del coche.'
const TOKENS = RESPUESTA.match(/\S+\s*/g)

// Tiempos ilustrativos, no medidos con un proveedor real
const SCENARIOS = [
  { name: 'Modelo rápido', firstMs: 400, perTokenMs: 25, hint: 'Primer token pronto y generación ágil.' },
  { name: 'Modelo grande', firstMs: 1200, perTokenMs: 60, hint: 'Más calidad, más espera: aquí el streaming se nota mucho.' },
  { name: 'Modelo con razonamiento', firstMs: 4000, perTokenMs: 45, hint: 'Piensa antes de escribir: el primer token tarda, con o sin streaming.' },
]

const fmt = ms => (ms / 1000).toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' s'

function Panel({ title, color, text, status, elapsed }) {
  return (
    <div style={{ flex: '1 1 260px', minWidth: 0, border: '1px solid #e5e7eb', borderRadius: '8px', padding: '0.9rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
        <span style={{ fontSize: '13px', fontWeight: 600, color }}>{title}</span>
        <span style={{ fontSize: '12px', fontFamily: 'monospace', color: '#6b7280' }}>{fmt(elapsed)}</span>
      </div>
      <p style={{ fontSize: '14px', lineHeight: '1.55', minHeight: '120px', margin: 0, color: text ? 'inherit' : '#9ca3af' }}>
        {text || status}
      </p>
    </div>
  )
}

export default function StreamingViz() {
  const [scIdx, setScIdx] = useState(1)
  const [t, setT] = useState(0)
  const [running, setRunning] = useState(false)
  const start = useRef(0)
  const raf = useRef(0)

  const sc = SCENARIOS[scIdx]
  const totalMs = sc.firstMs + TOKENS.length * sc.perTokenMs

  useEffect(() => {
    if (!running) return
    const tick = () => {
      const now = performance.now() - start.current
      setT(Math.min(now, totalMs))
      if (now < totalMs) raf.current = requestAnimationFrame(tick)
      else setRunning(false)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [running, totalMs])

  function play() {
    start.current = performance.now()
    setT(0)
    setRunning(true)
  }

  function choose(i) {
    cancelAnimationFrame(raf.current)
    setRunning(false)
    setT(0)
    setScIdx(i)
  }

  const shown = t < sc.firstMs ? 0 : Math.min(TOKENS.length, Math.floor((t - sc.firstMs) / sc.perTokenMs) + 1)
  const streamText = TOKENS.slice(0, shown).join('')
  const blockText = t >= totalMs ? RESPUESTA : ''
  const waiting = t === 0 && !running ? 'Pulsa «Enviar pregunta».' : 'Esperando respuesta…'

  const btn = active => ({
    fontSize: '12px', cursor: 'pointer', padding: '5px 14px', borderRadius: '6px',
    border: active ? '1px solid #85B7EB' : '1px solid #d1d5db',
    background: active ? '#E6F1FB' : 'transparent',
    color: active ? '#0C447C' : '#6b7280',
  })

  return (
    <div style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
        {SCENARIOS.map((s, i) => <button key={i} onClick={() => choose(i)} style={btn(i === scIdx)}>{s.name}</button>)}
      </div>
      <p style={{ fontSize: '12px', color: '#9ca3af', fontStyle: 'italic', marginBottom: '1rem' }}>
        {sc.hint} Primer token a los {fmt(sc.firstMs)}, respuesta completa a los {fmt(totalMs)}.
      </p>

      <button onClick={play} disabled={running} style={{ ...btn(false), color: '#374151', marginBottom: '1rem', opacity: running ? 0.5 : 1 }}>
        Enviar pregunta
      </button>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Panel title=".call()" color="#888780" text={blockText} status={waiting} elapsed={t} />
        <Panel title=".stream()" color="#378ADD" text={streamText} status={waiting} elapsed={t} />
      </div>

      <p style={{ fontSize: '11px', color: '#9ca3af', marginTop: '1rem' }}>
        Tiempos ilustrativos, no medidos con un proveedor concreto. Los dos paneles tardan lo mismo en tener la respuesta completa.
      </p>
    </div>
  )
}
