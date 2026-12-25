import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { signIn } from '@/lib/cloud'
import { Button, Title } from '@/ui/bits'

const field = 'h-11 rounded-md border border-field bg-bg px-3 text-base font-normal'

export function SignIn() {
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    try {
      await signIn(String(data.get('email')).trim(), String(data.get('password')))
      navigate('/')
    } catch (err) {
      setError((err as Error).message)
      setBusy(false)
    }
  }
  return (
    <main className="flex min-h-dvh items-center justify-center p-6">
      <title>Entrar · Estudos</title>
      <form onSubmit={submit} className="flex w-full max-w-85 flex-col gap-4.5">
        <Title className="mb-1.5 text-[30px]">Estudos</Title>
        <label className="flex flex-col gap-1.5 text-[15px] font-medium">E-mail<input name="email" type="email" autoComplete="email" required className={field} /></label>
        <label className="flex flex-col gap-1.5 text-[15px] font-medium">Senha<input name="password" type="password" autoComplete="current-password" required className={field} /></label>
        {error && <p role="alert" className="text-[15px] text-bad">{error}</p>}
        <Button main type="submit" disabled={busy} className="disabled:opacity-60">{busy ? 'Entrando…' : 'Entrar'}</Button>
        <Link to="/" className="flex min-h-11 items-center justify-center text-acc underline underline-offset-4">Usar sem conta</Link>
      </form>
    </main>
  )
}
