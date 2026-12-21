import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { structuredData } from './site.js'

// Used at build time by scripts/prerender.mjs to write the page's HTML into dist/index.html,
// so search engines and link previews see the full content without running JavaScript.
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
