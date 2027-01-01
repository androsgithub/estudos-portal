import { Check, Copy, ExternalLink, Globe } from 'lucide-react'
import { useState } from 'react'
import { useLocation } from 'react-router'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Switch } from '@/components/ui/switch'
import { isNative, SITE } from '@/lib/native'
import { publishNote, unpublishNote, useAccount } from '@/lib/cloud'
import { hasChanges, useNotes, type Note } from '@/lib/notes'
import { ButtonLink } from './bits'

/** No app, o endereço da página não serve para outra pessoa: o link é sempre o do site. */
export const publicUrl = (slug: string) => `${isNative ? SITE : location.origin + location.pathname}#/n/${slug}`

/** Publicar: abre a nota para quem tem o link. Cada mudança só vai ao ar quando se clica em "Publicar mudanças". */
export function Publish({ note }: { note: Note }) {
  const account = useAccount()
  const { pathname } = useLocation()
  const live = useNotes().published[note.id]
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const run = async (what: () => Promise<void>) => {
    setBusy(true)
    setError('')
    try {
      await what()
    } catch (e) {
      setError(e instanceof TypeError ? 'Sem conexão. Tente de novo.' : (e as Error).message)
    }
    setBusy(false)
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl(live.slug))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError('Não deu para copiar. Selecione o link e copie.')
    }
  }
  return (
    <Popover onOpenChange={() => setError('')}>
      <PopoverTrigger asChild>
        <Button variant={live ? 'outline' : 'default'}><Globe strokeWidth={1.75} />{live ? 'Publicada' : 'Publicar'}</Button>
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={8} className="flex w-95 max-w-[calc(100vw-24px)] flex-col gap-3.5 rounded-lg p-4.5 text-[0.9375rem]">
        {!account ? (
          <>
            <p>Para publicar, entre na sua conta. Sem ela, a nota fica só neste aparelho.</p>
            <ButtonLink main to="/entrar" state={{ from: pathname }}>Entrar</ButtonLink>
          </>
        ) : (
          <>
            <label className="flex items-center justify-between gap-3">
              <span>
                <span className="block font-semibold">{live ? 'Nota publicada' : 'Publicar nota'}</span>
                <span className="block text-sm text-mute">Quem tem o link pode ler.</span>
              </span>
              <Switch checked={!!live} disabled={busy} onCheckedChange={(on) => void run(() => (on ? publishNote(note.id) : unpublishNote(note.id)))} />
            </label>
            {live && (
              <>
                <div className="flex gap-2">
                  <input readOnly aria-label="Link da nota" value={publicUrl(live.slug)} onFocus={(e) => e.target.select()} className="h-11 min-w-0 flex-1 truncate rounded-md border border-strong bg-transparent px-3 text-sm text-ink2 md:pointer-fine:h-10" />
                  <Button variant="outline" onClick={() => void copy()}>{copied ? <Check /> : <Copy strokeWidth={1.75} />}{copied ? 'Copiado' : 'Copiar'}</Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button asChild variant="outline"><a href={publicUrl(live.slug)} target="_blank" rel="noreferrer"><ExternalLink strokeWidth={1.75} />Abrir</a></Button>
                  {hasChanges(note, live) && <Button disabled={busy} onClick={() => void run(() => publishNote(note.id))}>Publicar mudanças</Button>}
                </div>
              </>
            )}
            {busy && <p role="status" className="text-sm text-mute">Um instante…</p>}
            {error && <p role="alert" className="text-sm text-bad">{error}</p>}
          </>
        )}
      </PopoverContent>
    </Popover>
  )
}
