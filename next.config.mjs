import nextra from 'nextra'

const withNextra = nextra({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.jsx',
})

export default withNextra({
  async redirects() {
    return [
      { source: '/parte-1/capitulo-3', destination: '/parte-2/capitulo-4', permanent: true },
      { source: '/parte-1/capitulo-3/seccion-3-1', destination: '/parte-2/capitulo-4/seccion-4-1', permanent: true },
      { source: '/parte-2/capitulo-4/seccion-3-1', destination: '/parte-2/capitulo-4/seccion-4-1', permanent: true },
    ]
  },
})
