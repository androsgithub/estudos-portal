import { expect, it } from 'vitest'
import { linkError, readReturn } from './login'

it('lê a volta do login e não confunde com as telas do site', () => {
  expect(readReturn('?code=abc', '#/')).toEqual({ code: 'abc' })
  expect(readReturn('', '#error=access_denied&error_code=otp_expired')).toEqual({ error: 'O link venceu ou já foi usado. Peça outro.' })
  expect(readReturn('?error=access_denied', '')).toEqual({ error: 'O login foi cancelado.' })
  for (const hash of ['', '#/', '#/praticar?materia=linux', '#/linux/01-fundamentos/resumo?assunto=3', '#module=ihc/01-fundamentos&tab=quiz']) expect(readReturn('', hash)).toBeNull()
})
it('separa a espera de um minuto do limite por hora', () => {
  const code = 'over_email_send_rate_limit'
  expect(linkError({ code, message: 'you can only request this after 42 seconds' })).toContain('um minuto')
  expect(linkError({ code, message: 'email rate limit exceeded' })).toContain('por hora')
})
