import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'DevCompass Docs',
    short_name: 'DevCompass',
    description: 'Documentation for DevCompass - pre-install vetting, MCP server, CVE/provenance checks, complete dead-code analysis, SBOMs, and verified auto-fix.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0a0a0a',
    icons: [
      {
        src: '/icon',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
