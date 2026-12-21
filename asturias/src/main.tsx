import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/playfair-display/wght.css'
import '@fontsource-variable/playfair-display/wght-italic.css'
import '@fontsource-variable/dm-sans/wght.css'
import '@fontsource-variable/caveat/wght.css'
import './styles/base.css'
import './styles/screens.css'
import './styles/sections.css'
import './styles/map.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
