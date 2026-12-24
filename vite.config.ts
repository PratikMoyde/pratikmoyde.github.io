import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const DEFAULT_ORIGIN = 'https://pratikmoyde.github.io'

function normalizeBase(value: string): string {
  const trimmed = value.trim()
  if (!trimmed || trimmed === '/') return '/'
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`
}

function seoFilesPlugin(siteUrl: string): Plugin {
  const origin = (siteUrl || DEFAULT_ORIGIN).replace(/\/$/, '')

  return {
    name: 'seo-files',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replaceAll('%VITE_SITE_URL%', origin)
      },
    },
    closeBundle() {
      const dist = resolve(process.cwd(), 'dist')
      mkdirSync(dist, { recursive: true })

      const projectsSource = readFileSync(resolve(process.cwd(), 'src/data/projects.ts'), 'utf8')
      const slugs = [...projectsSource.matchAll(/slug:\s*'([^']+)'[\s\S]*?tier:\s*'([^']+)'[\s\S]*?(?:placeholder:\s*(true|false))?/g)]
        .filter((match) => match[3] !== 'true' && !match[1].startsWith('project-placeholder'))
        .map((match) => match[1])
      const paths = ['/', ...slugs.map((slug) => `/projects/${slug}`)]
      const urls = paths
        .map(
          (path) => `  <url>
    <loc>${origin}${path === '/' ? '/' : path}</loc>
  </url>`,
        )
        .join('\n')

      writeFileSync(
        resolve(dist, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
      )
      writeFileSync(
        resolve(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
      )
    },
  }
}

function githubPagesPlugin(): Plugin {
  return {
    name: 'github-pages-spa',
    closeBundle() {
      const dist = resolve(process.cwd(), 'dist')
      mkdirSync(dist, { recursive: true })
      copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
      writeFileSync(resolve(dist, '.nojekyll'), '')
    },
  }
}

function preloadPrimaryFontPlugin(base: string): Plugin {
  return {
    name: 'preload-primary-font',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html
        const fontFile = Object.keys(ctx.bundle).find(
          (file) => file.includes('inter-latin-wght-normal') && file.endsWith('.woff2'),
        )
        if (!fontFile) return html
        const href = `${base}${fontFile}`.replace(/\/{2,}/g, '/')
        const tag = `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin>`
        return html.replace('</head>', `    ${tag}\n  </head>`)
      },
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = env.VITE_SITE_URL?.trim() ?? ''
  const base = normalizeBase(env.VITE_BASE_PATH ?? '/')

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      seoFilesPlugin(siteUrl),
      preloadPrimaryFontPlugin(base),
      githubPagesPlugin(),
    ],
  }
})
