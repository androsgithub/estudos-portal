import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { googleLink, sendLink, signIn, useAccount } from '@/lib/cloud'
import { RESEND_MS, setLogin, useLogin } from '@/lib/login'
import { isNative, LOGIN_BACK } from '@/lib/native'
import { Button, Title } from '@/ui/bits'

const field = 'h-11 w-full rounded-md border border-field bg-bg px-3 text-base font-normal md:pointer-fine:h-10'
const button = 'w-full md:pointer-fine:h-10'
/** Quem veio de uma nota volta para ela, também quando o login sai da página. */
const FROM = 'estudos_login_volta'
const back = () => (isNative ? LOGIN_BACK : location.origin + location.pathname)

const Google = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" className="size-4.5">
    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.5 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.8 6C12.3 13.4 17.7 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 7l7.4 5.7c4.3-4 6.9-9.9 6.9-17.2z" />
    <path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6C1 16.6 0 20.2 0 24s1 7.4 2.6 10.7l7.8-6z" />
    <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.7-3.9-13.6-9.4l-7.8 6C6.6 42.6 14.6 48 24 48z" />
  </svg>
)

/** Segundos até poder pedir outro link. */
function useCountdown(until: number) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (until <= Date.now()) return
    const timer = setInterval(() => {
      setNow(Date.now())
      if (Date.now() >= until) clearInterval(timer)
    }, 500)
    return () => clearInterval(timer)
  }, [until])
  return Math.max(0, Math.ceil((until - now) / 1000))
}

/** Entrar com Google, com a senha ou por um link no e-mail. */
export function SignIn() {
  const navigate = useNavigate()
  const account = useAccount()
  const login = useLogin()
  const from = (useLocation().state as { from?: string } | null)?.from ?? sessionStorage.getItem(FROM) ?? '/'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState<'password' | 'link'>()
  const [sent, setSent] = useState<{ email: string; at: number }>()
  const [waiting, setWaiting] = useState(false)
  const emailField = useRef<HTMLInputElement>(null)
  const sentText = useRef<HTMLParagraphElement>(null)
  const wait = useCountdown(sent ? sent.at + RESEND_MS : 0)
  const working = !!busy || !!login.busy

  useEffect(() => {
    if (!account) return
    sessionStorage.removeItem(FROM)
    navigate(from, { replace: true })
  }, [account, from, navigate])
  useEffect(() => {
    if (waiting) sentText.current?.focus()
  }, [waiting])

  const attempt = async (what: () => Promise<void>) => {
    setLogin({})
    sessionStorage.setItem(FROM, from)
    try {
      await what()
    } catch (e) {
      setLogin({ error: (e as Error).message })
    }
    setBusy(undefined)
  }
  const google = () =>
    attempt(async () => {
      setLogin({ busy: true })
      const url = await googleLink(back())
      if (isNative) await (await import('@/native/login')).openLogin(url)
      else location.assign(url)
    })
  const enter = (e: FormEvent) => {
    e.preventDefault()
    setBusy('password')
    void attempt(() => signIn(email.trim(), password))
  }
  const link = (to: string) => {
    // Voltou e pediu de novo para o mesmo e-mail: o link que já foi ainda vale.
    if (sent?.email === to && wait > 0) return setWaiting(true)
    setBusy('link')
    void attempt(async () => {
      await sendLink(to, back())
      setSent({ email: to, at: Date.now() })
      setWaiting(true)
    })
  }

  const error = login.error && <p role="alert" id="login-error" className="text-[0.9375rem] text-bad">{login.error}</p>
  return (
    <main className="flex min-h-dvh justify-center px-6 pt-[max(1.5rem,18vh)] pb-6">
      <title>Entrar · Estudos</title>
      <div className="flex w-full max-w-90 flex-col text-center huge:[zoom:1.35]">
        <img src="./favicon.svg" alt="" className="mx-auto size-12" />
        <Title className="mt-4.5 text-[1.75rem]">Estudos</Title>
        <p className="mt-2 mb-5 text-balance text-mute">Seu progresso e suas notas em todos os aparelhos.</p>
        {waiting && sent ? (
          <div className="flex flex-col gap-2">
            <p ref={sentText} tabIndex={-1} className="mb-2 wrap-anywhere outline-none">
              Enviamos um link para <b className="font-medium">{sent.email}</b>. {isNative ? 'Abra o e-mail neste celular e toque no link.' : 'Abra o link neste mesmo navegador.'}
            </p>
            <Button onClick={() => link(sent.email)} disabled={working || wait > 0} className={button}>{wait > 0 ? `Reenviar em ${wait} s` : 'Reenviar link'}</Button>
            <Button onClick={() => { setLogin({}); setWaiting(false) }} className={button}>Voltar</Button>
            {error}
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <Button onClick={google} disabled={working} className={button}><Google />Entrar com Google</Button>
            {login.busy && <p role="status" className="text-[0.9375rem] text-mute">{isNative ? 'Termine o login no navegador. O Estudos abre sozinho em seguida.' : 'Entrando…'}</p>}
            <p className="flex items-center gap-3 py-1 text-sm text-mute before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">ou</p>
            <form onSubmit={enter} className="flex flex-col gap-2">
              <input ref={emailField} name="email" type="email" required autoComplete="username" placeholder="E-mail" aria-label="E-mail" aria-describedby={login.error && 'login-error'} value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
              <input name="password" type="password" required autoComplete="current-password" placeholder="Senha" aria-label="Senha" aria-describedby={login.error && 'login-error'} value={password} onChange={(e) => setPassword(e.target.value)} className={field} />
              <Button type="submit" disabled={working} className={button}>{busy === 'password' ? 'Entrando…' : 'Entrar'}</Button>
              {/* Sem senha, ou esquecida: o link usa o mesmo campo de e-mail. */}
              <Button disabled={working} onClick={() => emailField.current?.reportValidity() && link(email.trim().toLowerCase())} className={`${button} border-transparent bg-transparent text-mute`}>{busy === 'link' ? 'Enviando…' : 'Receber link por e-mail'}</Button>
            </form>
            {error}
            <Link to={from} onClick={() => setLogin({})} className="mt-3 flex min-h-11 items-center justify-center text-acc underline underline-offset-4">Usar sem conta</Link>
          </div>
        )}
      </div>
    </main>
  )
}
