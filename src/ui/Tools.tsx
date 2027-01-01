import { Layers, NotebookPen, Plus, Search } from 'lucide-react'
import { DropdownMenu } from 'radix-ui'
import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { findModule, findSubject, modules } from '@/lib/content'
import { useNotes } from '@/lib/notes'
import { dueCards, useProgress } from '@/lib/progress'
import { plural } from './bits'
import { draft, NoteEditor } from './NoteEditor'

const item = 'flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-3 text-[0.9375rem] outline-none data-highlighted:bg-accent'

/** Botão flutuante com o que se usa de qualquer tela. Dentro de um módulo, vale para ele. */
export function Tools() {
  const { pathname } = useLocation()
  const [subjectId, moduleId] = pathname.slice(1).split('/')
  const m = findModule(`${subjectId}/${moduleId}`)
  const subject = findSubject(subjectId)
  const mods = m ? [m] : (subject?.modules ?? modules)
  const all = dueCards(mods, useProgress()).length
  // Hoje e Praticar já têm a própria revisão.
  const due = pathname === '/' || pathname === '/praticar' ? 0 : all
  const [note, setNote] = useState('')
  const writing = useRef(false)
  return (
    <>
      <DropdownMenu.Root modal={false}>
        <DropdownMenu.Trigger aria-label="Ferramentas" title="Ferramentas" className="group fixed right-4 bottom-4 z-30 flex size-14 items-center justify-center rounded-full bg-ink text-bg shadow-lg md:right-5 md:bottom-5 md:size-12">
          <Plus size={24} strokeWidth={1.75} className="transition-transform duration-150 group-data-[state=open]:rotate-45" />
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            side="top"
            align="end"
            sideOffset={10}
            // Ao abrir a nota, o cursor vai para ela, e não de volta para o botão.
            onCloseAutoFocus={(e) => { if (writing.current) e.preventDefault(); writing.current = false }}
            className="z-50 min-w-56 rounded-lg border bg-popover p-1.5 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-2"
          >
            <DropdownMenu.Item className={item} onSelect={() => { writing.current = true; setNote(crypto.randomUUID()) }}><NotebookPen size={18} strokeWidth={1.75} className="text-mute" />Nova nota</DropdownMenu.Item>
            {due > 0 && <DropdownMenu.Item asChild className={item}><Link to={`/${m ? m.key : (subject?.id ?? 'praticar')}/cartoes`}><Layers size={18} strokeWidth={1.75} className="text-mute" />Revisar {plural(due, 'cartão', 'cartões')}</Link></DropdownMenu.Item>}
            {pathname !== '/busca' && <DropdownMenu.Item asChild className={item}><Link to="/busca"><Search size={18} strokeWidth={1.75} className="text-mute" />Buscar</Link></DropdownMenu.Item>}
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
      <Dialog open={!!note} onOpenChange={(open) => !open && setNote('')}>
        {note && <QuickNote id={note} module={m?.key ?? null} />}
      </Dialog>
    </>
  )
}

function QuickNote({ id, module }: { id: string; module: string | null }) {
  const saved = useNotes().notes[id]
  return (
    <DialogContent
      aria-describedby={undefined}
      // A lista que o [[ abre fica fora da janela: clicar nela não fecha a nota.
      onInteractOutside={(e) => { if (document.querySelector('[role=listbox]')) e.preventDefault() }}
      // No celular fica no alto, para o teclado não cobrir.
      className="top-4 max-w-160 translate-y-0 px-5 pt-2 pb-4 md:top-1/2 md:-translate-y-1/2 md:px-7 md:pt-4 md:pb-5"
    >
      <DialogTitle className="flex min-h-10 items-center font-semibold">Nova nota</DialogTitle>
      <NoteEditor compact note={saved ?? draft(id, module)} />
    </DialogContent>
  )
}
