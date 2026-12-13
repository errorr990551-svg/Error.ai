/* eslint-disable react-refresh/only-export-components -- server-only build entry, never hot-reloaded */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

export { resolveRoute, renderHeadHtml } from './seo/meta.js'
export { STATIC_PAGES, SITE_URL, REDIRECTS } from './seo/config.js'
export { default as pageMasterIndex } from './data/pageMasterIndex.json'

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  )
}
