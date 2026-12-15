'use client'

import { useState } from 'react'

// Lo único que cambia al cambiar de proveedor: la dependencia y la configuración.
const PROVIDERS = [
  {
    name: 'OpenAI',
    color: '#378ADD',
    hint: 'API pública. Los datos salen de tu infraestructura.',
    artifact: 'spring-ai-starter-model-openai',
    yml: [
      'spring:',
      '  ai:',
      '    openai:',
      '      api-key: ${OPENAI_API_KEY}',
      '      chat:',
      '        model: gpt-5-mini',
    ],
  },
  {
    name: 'Anthropic',
    color: '#D85A30',
    hint: 'API pública. Mismo código, otro proveedor.',
    artifact: 'spring-ai-starter-model-anthropic',
    yml: [
      'spring:',
      '  ai:',
      '    anthropic:',
      '      api-key: ${ANTHROPIC_API_KEY}',
      '      chat:',
      '        model: claude-sonnet-5-5',
    ],
  },
  {
    name: 'Ollama (local)',
    color: '#1D9E75',
    hint: 'Modelo en tu máquina o en tu red. Sin API key y sin que los datos salgan.',
    artifact: 'spring-ai-starter-model-ollama',
    yml: [
      'spring:',
      '  ai:',
      '    ollama:',
      '      base-url: http://localhost:11434',
      '      chat:',
      '        model: mistral',
    ],
  },
]

const JAVA = [
  '@RestController',
  'class ConsultaController {',
  '',
  '    private final ChatClient chatClient;',
  '',
  '    ConsultaController(ChatClient.Builder builder) {',
  '        this.chatClient = builder.build();',
  '    }',
  '',
  '    @PostMapping("/consultas")',
  '    String consultar(@RequestBody String pregunta) {',
  '        return chatClient.prompt()',
  '                .user(pregunta)',
  '                .call()',
  '                .content();',
  '    }',
  '}',
]

const box = {
  fontFamily: 'monospace',
  fontSize: '12.5px',
  lineHeight: '1.55',
  padding: '0.75rem 1rem',
  borderRadius: '8px',
  border: '1px solid #e5e7eb',
  background: '#f9fafb',
  overflowX: 'auto',
  whiteSpace: 'pre',
  margin: 0,
}

const label = { fontSize: '13px', fontWeight: 500, marginBottom: '6px' }

export default function ProveedorSwitch() {
  const [idx, setIdx] = useState(0)
  const p = PROVIDERS[idx]

  return (
    <div style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>

      {/* Proveedores */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
        {PROVIDERS.map((pr, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            style={{
              fontSize: '12px',
              cursor: 'pointer',
              padding: '5px 14px',
              borderRadius: '6px',
              border: i === idx ? '1px solid #85B7EB' : '1px solid #d1d5db',
              background: i === idx ? '#E6F1FB' : 'transparent',
              color: i === idx ? '#0C447C' : '#6b7280',
            }}
          >
            {pr.name}
          </button>
        ))}
      </div>
      <p style={{ fontSize: '12px', color: '#9ca3af', fontStyle: 'italic', marginBottom: '1.25rem' }}>{p.hint}</p>

      <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>

        {/* Lo que cambia */}
        <div style={{ flex: '1 1 260px', minWidth: 0 }}>
          <p style={label}>
            Lo que cambia{' '}
            <span style={{ fontSize: '11px', fontWeight: 600, color: p.color, border: `1px solid ${p.color}`, borderRadius: '10px', padding: '1px 8px', marginLeft: '4px' }}>
              {p.name}
            </span>
          </p>
          <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 4px' }}>pom.xml</p>
          <pre style={{ ...box, borderLeft: `3px solid ${p.color}`, marginBottom: '10px' }}>
{`<dependency>
    <groupId>org.springframework.ai</groupId>
    <artifactId>`}<strong style={{ color: p.color }}>{p.artifact}</strong>{`</artifactId>
</dependency>`}
          </pre>
          <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 4px' }}>application.yml</p>
          <pre style={{ ...box, borderLeft: `3px solid ${p.color}` }}>
            {p.yml.join('\n')}
          </pre>
        </div>

        {/* Lo que no cambia */}
        <div style={{ flex: '1 1 300px', minWidth: 0 }}>
          <p style={label}>
            Lo que no cambia{' '}
            <span style={{ fontSize: '11px', fontWeight: 600, color: '#6b7280', border: '1px solid #d1d5db', borderRadius: '10px', padding: '1px 8px', marginLeft: '4px' }}>
              ni una línea
            </span>
          </p>
          <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 4px' }}>ConsultaController.java</p>
          <pre style={box}>{JAVA.join('\n')}</pre>
        </div>
      </div>

      <p style={{ fontSize: '11px', color: '#9ca3af', marginTop: '1rem' }}>
        Los nombres de modelo son ejemplos: usa los que tengas disponibles en tu proveedor.
      </p>
    </div>
  )
}
