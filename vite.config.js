import { defineConfig, build } from 'vite'
import react from '@vitejs/plugin-react'
import { readFile, writeFile, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Después del build normal, arma el HTML de la página con React (prerender) y le
// agrega los datos estructurados para Google. Así el contenido está en el HTML
// que reciben los buscadores, y la página se ve antes de que cargue el JavaScript.
function prerender() {
  let config
  return {
    name: 'tz-prerender',
    apply: 'build',
    configResolved(c) {
      config = c
    },
    async closeBundle() {
      if (config.build.ssr) return
      const root = config.root
      const tmp = resolve(root, '.prerender')
      await build({
        root,
        logLevel: 'warn',
        build: { ssr: 'src/entry-server.jsx', outDir: tmp, emptyOutDir: true },
      })
      const { render, jsonLd } = await import(pathToFileURL(resolve(tmp, 'entry-server.js')).href)
      const file = resolve(root, config.build.outDir, 'index.html')
      let html = await readFile(file, 'utf8')
      if (!html.includes('<div id="root"></div>')) throw new Error('prerender: no encontré <div id="root"></div>')
      html = html
        .replace('<div id="root"></div>', `<div id="root">${render()}</div>`)
        .replace('</head>', `  <script type="application/ld+json">${jsonLd()}</script>\n  </head>`)
      await writeFile(file, html)
      await rm(tmp, { recursive: true, force: true })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), prerender()],
})
