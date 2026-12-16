'use client'

// Una decisión de arquitectura en el punto del texto donde aparece.
// elige: lo que recomendamos · frente: la alternativa descartada · cambiaria: cuándo invertirías la decisión
export default function Decision({ elige, frente, cambiaria }) {
  const row = (label, text, color) => (
    <div style={{ display: 'flex', gap: '10px', alignItems: 'baseline', flexWrap: 'wrap' }}>
      <span style={{ fontSize: '12px', fontWeight: 600, color, minWidth: '128px' }}>{label}</span>
      <span style={{ fontSize: '14px', lineHeight: '1.5', flex: '1 1 260px', minWidth: 0 }}>{text}</span>
    </div>
  )
  return (
    <div style={{
      margin: '1.5rem 0',
      padding: '0.9rem 1.1rem',
      borderRadius: '8px',
      border: '1px solid #e5e7eb',
      borderLeft: '4px solid #534AB7',
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
    }}>
      <span style={{ fontSize: '12px', fontWeight: 600, color: '#534AB7', marginBottom: '2px' }}>Decisión de arquitectura</span>
      {row('Elegimos', elige, '#1D9E75')}
      {row('Frente a', frente, '#888780')}
      {row('Cambiaría si', cambiaria, '#D85A30')}
    </div>
  )
}
