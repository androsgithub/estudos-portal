import { useSyncExternalStore } from 'react'

/** O login que sai da página: Google ou link por e-mail. `busy`: esperando ele voltar. */
export interface LoginState {
  busy?: boolean
  error?: string
}
let state: LoginState = {}
const listeners = new Set<() => void>()
export function setLogin(next: LoginState) {
  state = next
  listeners.forEach((fn) => fn())
}
export const getLogin = () => state
export const useLogin = () =>
  useSyncExternalStore((fn) => {
    listeners.add(fn)
    return () => void listeners.delete(fn)
  }, getLogin)

/** O Supabase recusa outro pedido para o mesmo e-mail antes disso. */
export const RESEND_MS = 60_000
export const failedLink = 'O link não serviu aqui. Peça outro e abra-o no mesmo aparelho em que pediu.'

/** Por que o link por e-mail não foi enviado. */
export function linkError(e: { code?: string; name?: string; message: string }) {
  if (e.name === 'AuthRetryableFetchError') return 'Não deu para falar com o servidor. Confira a internet e tente de novo.'
  switch (e.code) {
    case 'otp_disabled':
    case 'signup_disabled':
    case 'user_not_found':
      return 'Não há conta com esse e-mail.'
    case 'email_address_invalid':
    case 'validation_failed':
      return 'Confira o e-mail digitado.'
    case 'over_email_send_rate_limit':
      // O mesmo código vale para "espere uns segundos" e para o limite por hora.
      return /after \d+ second/.test(e.message) ? 'Espere um minuto para pedir outro link.' : 'O limite de e-mails por hora acabou. Entre com a senha ou tente mais tarde.'
    case 'over_request_rate_limit':
      return 'Muitas tentativas. Espere alguns minutos.'
  }
  return 'Não deu para enviar o link. Tente de novo.'
}

/** O que veio no endereço de volta: o código para trocar pela sessão, ou o erro. null: não é volta de login. */
export function readReturn(search: string, hash: string): { code: string } | { error: string } | null {
  const p = new URLSearchParams(search)
  for (const [k, v] of new URLSearchParams(hash.replace(/^#/, ''))) if (!p.has(k)) p.set(k, v)
  const code = p.get('code')
  if (code) return { code }
  if (p.get('error_code') === 'otp_expired') return { error: 'O link venceu ou já foi usado. Peça outro.' }
  if (p.get('error') === 'access_denied') return { error: 'O login foi cancelado.' }
  return p.has('error') ? { error: 'O login não deu certo. Tente de novo.' } : null
}
