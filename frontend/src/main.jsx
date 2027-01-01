import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { normalizePath } from './seo/head.js'
import { loadRoute, routeFromHtml } from './seo/route-data.js'

const container = document.getElementById('root')
const app = (route) => (
  <StrictMode>
    <BrowserRouter>
      <App initialRoute={route} />
    </BrowserRouter>
  </StrictMode>
)

// Pages are prerendered at build time; hydrate them instead of re-rendering.
const route = routeFromHtml()
if (route) hydrateRoot(container, app(route))
else loadRoute(normalizePath(window.location.pathname)).then((r) => createRoot(container).render(app(r))) // npm run dev
