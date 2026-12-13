import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

const container = document.getElementById('root')
// Pages are prerendered at build time; hydrate them instead of re-rendering.
if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)
