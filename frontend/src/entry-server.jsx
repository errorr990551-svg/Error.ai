/* eslint-disable react-refresh/only-export-components -- server-only build entry, never hot-reloaded */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

export { resolveRoute, PUBLISHED_PATHS, UNPUBLISHED_PATHS } from './seo/meta.js'
export { renderHeadHtml, serializeSchema } from './seo/head.js'
export { SITE_URL, REDIRECTS } from './seo/config.js'

export function render(route) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={route.path}>
        <App initialRoute={route} />
      </StaticRouter>
    </StrictMode>
  )
}
