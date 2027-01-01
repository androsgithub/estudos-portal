import { enterWithCode } from './cloud'
import { readReturn, setLogin } from './login'

/** Termina o login que voltou pelo endereço. Devolve false se o endereço não é de uma volta. */
export function finishLogin(search: string, hash: string) {
  const back = readReturn(search, hash)
  if (!back) return false
  if ('error' in back) setLogin(back)
  else {
    setLogin({ busy: true })
    enterWithCode(back.code).then(
      () => setLogin({}),
      (e: Error) => setLogin({ error: e.message }),
    )
  }
  return true
}

/** No site, a volta é a própria página, com o código no endereço. Mostra a tela Entrar e limpa o endereço. */
export function finishWebLogin() {
  if (finishLogin(location.search, location.hash)) history.replaceState(null, '', `${location.pathname}#/entrar`)
  // Desistiu na tela do Google e tocou em Voltar: a página volta como estava, esperando.
  addEventListener('pageshow', (e) => e.persisted && setLogin({}))
}
