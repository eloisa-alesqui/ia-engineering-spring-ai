import nextra from 'nextra'

const withNextra = nextra({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.jsx',
})

export default withNextra({
  // El capítulo de Prompt Engineering pasó de la Parte I (cap. 3) a la Parte II (cap. 4)
  async redirects() {
    return [
      { source: '/parte-1/capitulo-3', destination: '/parte-2/capitulo-4', permanent: true },
      { source: '/parte-1/capitulo-3/seccion-3-1', destination: '/parte-2/capitulo-4/seccion-4-1', permanent: true },
      { source: '/parte-2/capitulo-4/seccion-3-1', destination: '/parte-2/capitulo-4/seccion-4-1', permanent: true },
    ]
  },
})
