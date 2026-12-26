import { ChevronDown, FileText, Globe, Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { modules } from '@/lib/content'
import { docText } from '@/lib/doc'
import { findNotes, liveNotes, titleOf, useNotes, type Note } from '@/lib/notes'

export function NoteRow({ note, here, detail }: { note: Note; here?: boolean; detail?: boolean }) {
  const live = useNotes().published[note.id]
  const start = detail ? docText(note.doc).trim().split('\n')[0] : ''
  return (
    <Link to={`/notas/${note.id}`} aria-current={here || undefined} className={`flex min-h-11 items-center gap-2.5 rounded-md px-2.5 py-1.5 leading-snug ${here ? 'bg-sel font-semibold' : 'hover:bg-panel'}`}>
      <FileText size={18} strokeWidth={1.75} className={`flex-none ${here ? 'text-acc' : 'text-mute'}`} />
      <span className="min-w-0 flex-1">
        <span className="block truncate">{titleOf(note)}</span>
        {start && <span className="block truncate text-sm text-mute">{start}</span>}
      </span>
      {live && <Globe role="img" aria-label="Publicada" size={16} strokeWidth={1.75} className="flex-none text-ok" />}
    </Link>
  )
}

const day = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' })

/** Nota em cartão: título, começo do texto e o dia da última mudança. */
export function NoteCard({ note }: { note: Note }) {
  const live = useNotes().published[note.id]
  return (
    <Link to={`/notas/${note.id}`} className="flex flex-col gap-1.5 rounded-lg border bg-panel p-4 transition-colors duration-150 hover:border-strong md:min-h-48 md:p-5">
      <span className="line-clamp-2 font-semibold wrap-anywhere md:text-lg md:leading-snug">{titleOf(note)}</span>
      <span className="line-clamp-2 text-[0.9375rem] whitespace-pre-line text-ink2 wrap-anywhere md:line-clamp-4">{docText(note.doc).trim()}</span>
      <span className="mt-auto flex items-center justify-between pt-1.5 text-sm text-mute">
        {day.format(new Date(note.updated_at))}
        {live && <Globe role="img" aria-label="Publicada" size={16} strokeWidth={1.75} className="text-ok" />}
      </span>
    </Link>
  )
}

/** As notas por módulo, com busca. */
export function NoteList({ open }: { open?: string }) {
  const [query, setQuery] = useState('')
  const all = liveNotes(useNotes())
  const found = findNotes(all, query)
  const groups = [...modules.map((m) => ({ key: m.key, name: m.title })), { key: null, name: 'Sem módulo' }]
    .map((g) => ({ ...g, notes: found.filter((n) => (modules.some((m) => m.key === n.module_key) ? n.module_key : null) === g.key) }))
    .filter((g) => g.notes.length)
  if (!all.length) return null
  return (
    <div className="flex flex-col gap-2 text-[0.9375rem]">
      <label className="flex h-11 items-center gap-2.5 rounded-md border border-field px-3 text-mute focus-within:border-acc focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-acc md:pointer-fine:h-10">
        <Search size={18} strokeWidth={1.75} className="flex-none" />
        <input type="search" placeholder="Buscar nas notas" aria-label="Buscar nas notas" value={query} onChange={(e) => setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-mute md:text-[0.9375rem]" />
      </label>
      {groups.map((g) => (
        <details key={g.key} open className="group">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-md px-2 text-sm text-mute hover:text-ink md:pointer-fine:min-h-9 [&::-webkit-details-marker]:hidden">
            <ChevronDown size={16} strokeWidth={1.75} className="flex-none -rotate-90 transition-transform duration-150 group-open:rotate-0" />{g.name}
          </summary>
          {g.notes.map((n) => <NoteRow key={n.id} note={n} here={n.id === open} />)}
        </details>
      ))}
      {!found.length && <p role="status" className="px-2.5 text-mute">Nada com “{query.trim()}”.</p>}
    </div>
  )
}
