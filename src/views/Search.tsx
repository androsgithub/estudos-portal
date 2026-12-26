import { ChevronLeft, Search as SearchIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { findNotes, liveNotes, useNotes } from '@/lib/notes'
import { search, type Hit } from '@/lib/search'
import { NoteRow } from '@/ui/NoteList'
import { Shell } from '@/ui/Shell'

const MAX = 20

function Hits({ name, list }: { name: string; list: Hit[] }) {
  if (!list.length) return null
  return (
    <section>
      <h2 className="mb-3 font-semibold">{name}</h2>
      <ul>
        {list.slice(0, MAX).map((h, i) => (
          <li key={i} className="border-t border-line">
            <Link to={`/${h.module.key}${h.path ?? ''}`} className="-mx-2 block rounded-md px-2 py-3.5 leading-snug hover:bg-panel">
              {h.text}
              <span className="mt-0.5 block text-sm text-mute">{h.module.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      {list.length > MAX && <p className="border-t border-line pt-3 text-sm text-mute">Mais {list.length - MAX}. Escreva mais uma palavra para achar o certo.</p>}
    </section>
  )
}

export function Search() {
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState(params.get('q') ?? '')
  // O termo fica no endereço: voltar de um resultado mantém a busca.
  useEffect(() => {
    const t = setTimeout(() => setParams(q ? { q } : {}, { replace: true }), 250)
    return () => clearTimeout(t)
  }, [q, setParams])
  const found = search(q)
  const all = liveNotes(useNotes())
  const notes = q.trim() ? findNotes(all, q).slice(0, MAX) : []
  const none = q.trim() && !notes.length && !found.videos.length && !found.topics.length && !found.questions.length && !found.cards.length
  return (
    <Shell top={false}>
      <title>Buscar · Estudos</title>
      <main className="@container flex w-full flex-col gap-4 px-5 pb-24 md:gap-6 md:px-10 md:pt-4">
        <div className="sticky top-0 z-20 -mx-5 flex items-center gap-1 bg-bg py-2 pr-5 pl-2 md:mx-0 md:px-0 md:py-3">
          <Link to="/" aria-label="Voltar ao início" className="flex size-11 flex-none items-center justify-center md:hidden"><ChevronLeft size={22} strokeWidth={1.75} /></Link>
          <label className="flex h-12 flex-1 items-center gap-2.5 rounded-md border border-field px-3.5 text-mute focus-within:border-acc focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-acc">
            <SearchIcon size={18} strokeWidth={1.75} />
            <input autoFocus type="search" aria-label="Buscar" value={q} onChange={(e) => setQ(e.target.value)} className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none" />
          </label>
        </div>
        {/* Cada tipo de resultado numa coluna, enquanto couber. */}
        <div className="grid items-start gap-7 @4xl:grid-cols-[repeat(auto-fit,minmax(24rem,1fr))] @4xl:gap-x-12">
          {notes.length > 0 && (
            <section>
              <h2 className="mb-2 font-semibold">Minhas notas</h2>
              <div className="-mx-2.5">{notes.map((n) => <NoteRow key={n.id} note={n} detail />)}</div>
            </section>
          )}
          <Hits name="Vídeos" list={found.videos} />
          <Hits name="Resumo" list={found.topics} />
          <Hits name="Questões" list={found.questions} />
          <Hits name="Cartões" list={found.cards} />
        </div>
        {none && <p role="status" className="text-ink2">Nada com “{q.trim()}”.</p>}
      </main>
    </Shell>
  )
}
