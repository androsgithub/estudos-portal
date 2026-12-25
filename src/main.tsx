import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import { App } from './App'
import './index.css'
import { startCloud } from './lib/cloud'
import { oldLink } from './lib/oldLinks'

const target = oldLink(location.hash)
if (target) history.replaceState(null, '', target)

startCloud()
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
