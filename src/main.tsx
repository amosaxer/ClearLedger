import React from 'react'
import { createRoot } from 'react-dom/client'

import App from './App'
import './styless.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('ClearLedger could not find the root element.')
}

createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
