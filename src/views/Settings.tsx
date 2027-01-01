import { lazy, Suspense, useEffect, useState } from 'react'
import { Button as Base } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { signOut, useAccount } from '@/lib/cloud'
import { isNative, readManifest } from '@/lib/native'
import { CARD_OPTIONS, saveSettings, useSettings, type Theme } from '@/lib/settings'
import { cardMinutes } from '@/lib/today'
import { plural } from '@/lib/text'
import { Button, ButtonLink, Title } from '@/ui/bits'
import { Row, Section } from '@/ui/settingsParts'
import { Shell } from '@/ui/Shell'

// Só o app de Android baixa estas partes.
const Reminders = lazy(() => import('@/native/Settings').then((m) => ({ default: m.Reminders })))
const Updates = lazy(() => import('@/native/Settings').then((m) => ({ default: m.Updates })))

const THEMES: [Theme, string][] = [['system', 'Sistema'], ['light', 'Claro'], ['dark', 'Escuro']]

const ThemeChoice = ({ value }: { value: Theme }) => (
  <div role="radiogroup" aria-label="Tema" className="flex rounded-md border border-strong p-0.5">
    {THEMES.map(([theme, name]) => (
      <label key={theme} className="flex min-h-10 cursor-pointer items-center rounded-sm px-3 text-[0.9375rem] text-mute has-checked:bg-line has-checked:font-medium has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-acc md:pointer-fine:min-h-8.5">
        <input type="radio" name="theme" className="sr-only" checked={value === theme} onChange={() => saveSettings({ theme })} />
        {name}
      </label>
    ))}
  </div>
)

/** No site: baixar o app e como instalar. */
function Install() {
  // undefined: procurando. null: não deu.
  const [apk, setApk] = useState<{ url: string; tamanho: number } | null>()
  useEffect(() => {
    readManifest().then((m) => setApk(m.apk), () => setApk(null))
  }, [])
  return (
    <Section name="App para Android">
      <Row name="O mesmo site, com avisos na hora de estudar" detail={apk === null ? 'Não deu para achar o app. Confira a internet e abra esta tela de novo.' : 'Funciona sem internet, menos os vídeos.'}>
        {apk && <Base asChild variant="outline" size="lg"><a href={apk.url}>Baixar ({(apk.tamanho / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 0 })} MB)</a></Base>}
      </Row>
      <details>
        <summary className="flex min-h-11 w-fit cursor-pointer items-center text-acc underline underline-offset-4 md:pointer-fine:min-h-9">Como instalar</summary>
        <ol className="mt-1 flex list-decimal flex-col gap-2 pl-5">
          <li>Abra esta página no celular e toque em Baixar.</li>
          <li>Abra o arquivo baixado. O Android pede para permitir a instalação pelo navegador.</li>
          <li>Entre com a sua conta no app, para o progresso daqui aparecer lá.</li>
          <li>Permita os avisos quando o app perguntar. Depois disso, ele se atualiza sozinho.</li>
        </ol>
      </details>
    </Section>
  )
}

export function Settings() {
  const { theme, cards } = useSettings()
  const account = useAccount()
  return (
    <Shell tools={false}>
      <title>Configurações · Estudos</title>
      <main className="mx-auto w-full max-w-160 flex-1 px-5 pt-1 pb-16 md:px-10 md:pt-7 huge:[zoom:1.35]">
        <Title className="text-[1.625rem] md:text-[2.125rem]">Configurações</Title>
        <p className="mt-1 text-mute">Valem só neste aparelho.</p>
        <Section name="Aparência">
          <Row name="Tema"><ThemeChoice value={theme} /></Row>
        </Section>
        <Section name="Hoje">
          <Row name="Cartões por dia" detail={`No máximo. Uns ${plural(cardMinutes(cards), 'minuto', 'minutos')} de revisão.`} htmlFor="cards">
            <Select value={String(cards)} onValueChange={(n) => saveSettings({ cards: Number(n) })}>
              <SelectTrigger id="cards" className="min-w-20"><SelectValue /></SelectTrigger>
              <SelectContent position="popper" align="end">{CARD_OPTIONS.map((n) => <SelectItem key={n} value={String(n)}>{n}</SelectItem>)}</SelectContent>
            </Select>
          </Row>
        </Section>
        {isNative && <Suspense><Reminders /></Suspense>}
        <Section name="Conta">
          {account ? (
            <Row name={account.email} detail={account.failed ? 'Sem sincronizar agora. Tudo salvo neste aparelho.' : 'Seu progresso e suas notas vão para todos os aparelhos.'}><Button onClick={signOut}>Sair</Button></Row>
          ) : (
            <Row name="Sem conta" detail="Seu progresso e suas notas ficam só neste aparelho."><ButtonLink to="/entrar" state={{ from: '/configuracoes' }}>Entrar</ButtonLink></Row>
          )}
        </Section>
        {isNative ? <Suspense><Updates /></Suspense> : <Install />}
      </main>
    </Shell>
  )
}
