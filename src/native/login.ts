import { App } from '@capacitor/app'
import { Browser } from '@capacitor/browser'
import { getLogin, setLogin } from '@/lib/login'
import { finishLogin } from '@/lib/loginReturn'
import { LOGIN_BACK } from '@/lib/native'

/** O Google não deixa entrar dentro de um app: o login abre no navegador e volta pelo endereço do app. */
export const openLogin = (url: string) => Browser.open({ url })

function finish(url: string) {
  if (!url.startsWith(LOGIN_BACK)) return
  void Browser.close().catch(() => {})
  const { search, hash } = new URL(url)
  location.hash = '/entrar'
  if (!finishLogin(search, hash)) setLogin({ error: 'O login não deu certo. Tente de novo.' })
}

export function startLogin() {
  void App.addListener('appUrlOpen', ({ url }) => finish(url))
  // A pessoa fechou o navegador. A volta pelo endereço pode chegar um instante depois.
  let returned = 0
  void App.addListener('appUrlOpen', () => {
    returned = Date.now()
  })
  void Browser.addListener('browserFinished', () => {
    setTimeout(() => {
      if (getLogin().busy && Date.now() - returned > 3000) setLogin({ error: 'O login não voltou para o app. Tente de novo.' })
    }, 1500)
  })
}
