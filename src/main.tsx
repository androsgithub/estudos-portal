import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import { App } from './App'
import './index.css'
import { startCloud } from './lib/cloud'
import { finishWebLogin } from './lib/loginReturn'
import { isNative } from './lib/native'
import { oldLink } from './lib/oldLinks'
import { applyTheme } from './lib/settings'

applyTheme()

// Volta do Google ou do link por e-mail: lê o endereço antes de qualquer outra coisa.
finishWebLogin()

const target = oldLink(location.hash)
if (target) history.replaceState(null, '', target)

startCloud()
// Só no app de Android: avisos, botão Voltar e atualização. No site, nada disto é baixado.
if (isNative) void import('./native/start').then((m) => m.startNative())
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
