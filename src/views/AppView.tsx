import { lazy, Suspense, useEffect, useState } from 'react'
import { isNative, readManifest } from '@/lib/native'
import { Button as Base } from '@/components/ui/button'
import { Title } from '@/ui/bits'
import { Shell } from '@/ui/Shell'

const Settings = lazy(() => import('@/native/Settings'))

/** No site: como instalar o app. */
function Install() {
  // undefined: procurando. null: não deu.
  const [apk, setApk] = useState<{ url: string; tamanho: number } | null>()
  useEffect(() => {
    readManifest().then((m) => setApk(m.apk), () => setApk(null))
  }, [])
  return (
    <>
      <Title className="text-[1.625rem] md:text-[2.125rem]">App para Android</Title>
      <p className="mt-2 text-ink2">O mesmo site, com avisos na hora de estudar. Funciona sem internet, menos os vídeos.</p>
      <div className="mt-5 min-h-11">
        {apk ? <Base asChild size="lg"><a href={apk.url}>Baixar o app ({(apk.tamanho / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 0 })} MB)</a></Base> : <p role="status" className="text-mute">{apk === null ? 'Não deu para achar o app. Confira a internet e abra esta tela de novo.' : 'Procurando a versão mais nova…'}</p>}
      </div>
      <ol className="mt-6 flex list-decimal flex-col gap-2 pl-5">
        <li>Abra esta página no celular e toque em Baixar.</li>
        <li>Abra o arquivo baixado. O Android pede para permitir a instalação pelo navegador.</li>
        <li>Entre com a sua conta no app, para o progresso daqui aparecer lá.</li>
        <li>Permita os avisos quando o app perguntar.</li>
      </ol>
      <p className="mt-6 text-mute">Depois disso, o app se atualiza sozinho.</p>
    </>
  )
}

export const AppView = () => (
  <Shell tools={false}>
    <title>{`${isNative ? 'Avisos' : 'App para Android'} · Estudos`}</title>
    <main className="mx-auto w-full max-w-160 flex-1 px-5 pt-1 pb-16 md:px-10 md:pt-7 huge:[zoom:1.35]">{isNative ? <Suspense><Settings /></Suspense> : <Install />}</main>
  </Shell>
)
