import { ChevronLeft, FileText, Folder, Trash2 } from 'lucide-react'
import { lazy, Suspense, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { DialogClose } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAccount } from '@/lib/cloud'
import { modules } from '@/lib/content'
import { citing, deleteNote, NO_TITLE, titleOf, useNotes, useNotesFull, writeNote, type Note } from '@/lib/notes'
import { Button, ButtonLink, IconButton } from './bits'
import { Publish } from './Publish'

const RichEditor = lazy(() => import('./RichEditor'))
const NONE = 'nenhum'

/** Nota ainda não guardada: só vira nota de verdade quando algo é escrito. */
export const draft = (id: string, module_key: string | null): Note => ({ id, title: '', module_key, doc: null, created_at: '', updated_at: '', deleted: false })

/**
 * Uma nota aberta. Use com key={note.id}.
 * `compact`: na janela "Nova nota", sem publicar, apagar nem "Citada em".
 */
export function NoteEditor({ note, compact }: { note: Note; compact?: boolean }) {
  const navigate = useNavigate()
  const all = useNotes()
  const saved = !!all.notes[note.id]
  const failed = useAccount()?.failed
  const full = useNotesFull()
  const [dirty, setDirty] = useState(false)
  const [notice, setNotice] = useState('')
  const [bar, setBar] = useState<HTMLElement | null>(null)
  const focus = useRef<(() => void) | null>(null)
  const cited = compact ? [] : citing(all, note.id)
  // Escolher o módulo antes de escrever ainda não cria a nota.
  const [home, setHome] = useState(note.module_key)
  const write = (change: Parameters<typeof writeNote>[1]) => writeNote(note.id, saved ? change : { module_key: home, ...change })
  const state = notice || (full ? 'Sem espaço no navegador: apague algo' : dirty ? 'Salvando…' : !saved ? '' : failed ? 'Salvo neste aparelho' : 'Salvo')

  const title = (
    <textarea
      aria-label="Título da nota"
      placeholder={NO_TITLE}
      value={note.title}
      maxLength={300}
      rows={1}
      autoFocus={!saved}
      onChange={(e) => write({ title: e.target.value.replace(/\n/g, ' ') })}
      onKeyDown={(e) => {
        if (e.key !== 'Enter') return
        e.preventDefault()
        focus.current?.()
      }}
      className={`field-sizing-content w-full resize-none bg-transparent font-serif leading-tight font-bold outline-none placeholder:text-mute ${compact ? 'text-[1.375rem]' : 'text-[1.625rem] md:text-[2rem]'}`}
    />
  )
  const place = (
    <Select
      value={(saved ? note.module_key : home) ?? NONE}
      onValueChange={(v) => {
        const module_key = v === NONE ? null : v
        if (saved) write({ module_key })
        else setHome(module_key)
      }}
    >
      <SelectTrigger aria-label="Módulo da nota" className="mt-1 mb-3 -ml-2.5 max-w-full justify-start *:data-[slot=select-value]:block *:data-[slot=select-value]:truncate *:data-[slot=select-value]:line-clamp-none border-0 px-2.5 text-mute hover:bg-accent"><Folder strokeWidth={1.75} /><SelectValue /></SelectTrigger>
      <SelectContent position="popper" align="start">
        {modules.map((m) => <SelectItem key={m.key} value={m.key}>{m.title}</SelectItem>)}
        <SelectItem value={NONE}>Sem módulo</SelectItem>
      </SelectContent>
    </Select>
  )
  const text = (
    <Suspense fallback={<div className="min-h-50 flex-1" />}>
      <RichEditor id={note.id} doc={note.doc} onSave={(doc) => write({ doc })} onDirty={setDirty} onNotice={setNotice} focus={focus} bar={bar} />
    </Suspense>
  )
  const status = <span role="status" className={`text-sm ${notice || full ? 'text-ink2' : 'text-mute'}`}>{state}</span>

  if (compact)
    return (
      <div className="flex flex-col">
        <div ref={setBar} className="-mx-2.5 mb-3 min-h-10 md:pointer-fine:min-h-9" />
        {title}
        {place}
        {text}
        <div className="mt-4 flex min-h-11 items-center gap-2.5">
          <span className="flex-1">{status}</span>
          {saved && <ButtonLink to={`/notas/${note.id}`}>Abrir inteira</ButtonLink>}
          <DialogClose asChild><Button main>Pronto</Button></DialogClose>
        </div>
      </div>
    )

  return (
    <section aria-label="Nota aberta" className="flex min-h-dvh min-w-0 flex-1 flex-col md:px-10 md:pb-10">
      <div className="sticky top-0 z-20 flex min-h-14 items-center gap-1 bg-bg px-2 md:mb-4 md:flex-wrap md:gap-3 md:px-0 md:pt-4.5 md:pb-3">
        <Link to="/notas" aria-label="Voltar às notas" className="flex size-11 flex-none items-center justify-center text-ink2 md:-ml-3 lg:hidden"><ChevronLeft size={22} strokeWidth={1.75} /></Link>
        {/* No celular a barra fica embaixo, perto do teclado. */}
        <div ref={setBar} className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-bg px-2.5 py-1.5 md:static md:border-0 md:p-0" />
        <div className="flex min-w-0 flex-1 items-center justify-end gap-1.5 md:min-w-fit md:gap-2.5">
          <span className="min-w-0 flex-1 md:text-right">{status}</span>
          {saved && (
            <>
              <Publish note={note} />
              <AlertDialog>
                <AlertDialogTrigger asChild><IconButton name="Apagar nota" className="text-mute"><Trash2 strokeWidth={1.75} /></IconButton></AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Apagar “{titleOf(note)}”?</AlertDialogTitle>
                    <AlertDialogDescription>{all.published[note.id] ? 'Ela também sai do ar. ' : ''}Não dá para desfazer.</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction variant="destructive" onClick={() => { deleteNote(note.id); navigate('/notas', { replace: true }) }}>Apagar</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </>
          )}
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-180 flex-1 flex-col px-5 pt-2 pb-20 md:px-0 md:pb-0">
        {title}
        {place}
        {text}
        {cited.length > 0 && (
          <aside aria-label="Citada em" className="mt-10 border-t border-line pt-4 text-[0.9375rem]">
            <h2 className="mb-1 text-sm font-medium text-mute">Citada em</h2>
            {cited.map((n) => (
              <Link key={n.id} to={`/notas/${n.id}`} className="-mx-2.5 flex min-h-11 items-center gap-2.5 rounded-md px-2.5 hover:bg-panel md:pointer-fine:min-h-9.5"><FileText size={18} strokeWidth={1.75} className="flex-none text-mute" />{titleOf(n)}</Link>
            ))}
          </aside>
        )}
      </div>
    </section>
  )
}
