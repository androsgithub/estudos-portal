import { Maximize2, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { liveNotes, titleOf, useNotes } from '@/lib/notes'
import { IconButton } from './bits'
import { draft, NoteEditor } from './NoteEditor'

/** "Minhas notas" ao lado do resumo e dos exemplos: escreve sem sair da página. Só em tela larga. */
export function NotePanel({ module, className = '' }: { module: string; className?: string }) {
  const s = useNotes()
  const notes = liveNotes(s).filter((n) => n.module_key === module)
  // Começa na nota mexida por último; depois só muda quando a pessoa escolhe.
  const [id, setId] = useState(() => notes.toSorted((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at))[0]?.id ?? crypto.randomUUID())
  const note = s.notes[id]?.deleted ? undefined : s.notes[id]
  return (
    <aside aria-label="Minhas notas" className={`sticky top-6 max-h-[calc(100dvh-3rem)] flex-none flex-col gap-3 self-start overflow-y-auto ${className}`}>
      <div className="flex min-h-10 items-center gap-1">
        <h2 className="flex-1 text-[17px] font-semibold">Minhas notas</h2>
        {note && <IconButton asChild name="Abrir a nota inteira" className="text-mute"><Link to={`/notas/${id}`}><Maximize2 strokeWidth={1.75} /></Link></IconButton>}
        <IconButton name="Nova nota" onClick={() => setId(crypto.randomUUID())}><Plus strokeWidth={1.75} /></IconButton>
      </div>
      {(notes.length > 1 || (notes.length === 1 && !note)) && (
        <Select value={note ? id : ''} onValueChange={setId}>
          <SelectTrigger aria-label="Escolher nota" className="w-full"><SelectValue placeholder="Nota nova" /></SelectTrigger>
          <SelectContent position="popper">{notes.map((n) => <SelectItem key={n.id} value={n.id}>{titleOf(n)}</SelectItem>)}</SelectContent>
        </Select>
      )}
      <NoteEditor key={id} compact note={note ?? draft(id, module)} />
    </aside>
  )
}
