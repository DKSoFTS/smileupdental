// Runs after `vite build` and the SSR build (see the "build" script in package.json).
// Inserts the rendered page and the JSON-LD structured data into dist/index.html.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const htmlPath = `${root}dist/index.html`
const { render, structuredData } = await import(`${root}dist-ssr/entry-server.js`)

let html = await readFile(htmlPath, 'utf8')

const placeholder = '<div id="root"></div>'
if (!html.includes(placeholder)) throw new Error(`prerender: ${placeholder} not found in dist/index.html`)
html = html.replace(placeholder, `<div id="root">${render()}</div>`)

const jsonLd = JSON.stringify(structuredData()).replace(/</g, '\\u003c')
html = html.replace('</head>', `  <script type="application/ld+json">${jsonLd}</script>\n  </head>`)

await writeFile(htmlPath, html)
console.log('prerender: wrote dist/index.html')
