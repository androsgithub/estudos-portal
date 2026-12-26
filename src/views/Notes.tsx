import { BookOpen, Menu, Plus } from 'lucide-react'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router'
import { Button } from '@/components/ui/button'
import { findModule, type Module } from '@/lib/content'
import { liveNotes, titleOf, useNotes } from '@/lib/notes'
import { Title } from '@/ui/bits'
import { ModulePage } from '@/ui/ModulePage'
import { draft, NoteEditor } from '@/ui/NoteEditor'
import { NoteCard, NoteList } from '@/ui/NoteList'
import { Line } from '@/ui/Rich'
import { OpenMenu, Shell } from '@/ui/Shell'
import { LessonLink } from '@/ui/Source'

/** O endereço da nota nova já é o definitivo; ela só é guardada quando algo é escrito. */
function useNewNote() {
  const navigate = useNavigate()
  return (module: string | null) => navigate(`/notas/${crypto.randomUUID()}`, { state: { draft: true, module } })
}
const New = ({ module }: { module: string | null }) => {
  const create = useNewNote()
  return <Button onClick={() => create(module)} className="px-3 md:pointer-fine:h-9.5"><Plus />Nova</Button>
}

/** O resumo do módulo ao lado da nota: só em tela bem larga. */
const Lesson = ({ module: m }: { module: Module }) => (
  <aside aria-label="Resumo do módulo" className="sticky top-0 hidden h-dvh w-115 flex-none flex-col overflow-y-auto border-l border-line px-8 pb-5.5 @min-[1600px]:flex @min-[2000px]:w-140">
    <h2 className="sticky top-0 z-10 flex items-center gap-2.5 bg-bg pt-5.5 pb-4 text-lg font-semibold"><BookOpen size={20} strokeWidth={1.75} />Resumo do módulo</h2>
    {m.topics.map((t) => (
      <section key={t.title} className="border-t border-line py-4">
        <h3 className="text-[1.0625rem] leading-snug font-semibold">{t.title}</h3>
        <p className="mt-1 text-ink2"><Line text={t.text} /></p>
        {t.from && <div className="mt-3"><LessonLink module={m} from={t.from} /></div>}
      </section>
    ))}
  </aside>
)

/** Todas as notas: a lista de um lado, a nota aberta do outro. No celular e no tablet em pé, uma tela de cada vez. */
export function Notes() {
  const { note: id } = useParams()
  const s = useNotes()
  const state = useLocation().state as { draft?: boolean; module?: string | null } | null
  const create = useNewNote()
  const stored = id ? s.notes[id] : undefined
  const note = stored && !stored.deleted ? stored : id && !stored && state?.draft ? draft(id, state.module ?? null) : undefined
  if (id && !note) return <Navigate to="/notas" replace />
  const lesson = note?.module_key ? findModule(note.module_key) : undefined
  const recent = liveNotes(s).toSorted((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at)).slice(0, 24)
  const none = !recent.length
  return (
    <Shell top={false} tools={false}>
      <title>{`${note ? titleOf(note) : 'Minhas notas'} · Estudos`}</title>
      <main className="@container flex min-w-0 flex-1">
        <div className={`w-full flex-col gap-1.5 border-line px-4 pb-10 md:px-7.5 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-75 lg:flex-none lg:overflow-y-auto lg:border-r lg:px-3.5 ${note ? 'hidden' : 'flex'}`}>
          <div className="sticky top-0 z-10 flex flex-none items-center gap-1 bg-bg pt-2 pb-1 md:pt-4.5 md:pb-1.5 md:pl-2.5">
            <OpenMenu><Menu size={22} strokeWidth={1.75} /></OpenMenu>
            <Title className="flex-1 text-[1.25rem] md:text-[1.375rem]">Minhas notas</Title>
            <New module={note?.module_key ?? null} />
          </div>
          <NoteList open={id} />
          {none && !note && <p className="px-2.5 text-ink2 lg:hidden">Nenhuma nota ainda. Toque em Nova para escrever a primeira.</p>}
        </div>
        {note ? (
          <NoteEditor key={note.id} note={note} />
        ) : none ? (
          <div className="hidden flex-1 flex-col items-center justify-center gap-4 text-ink2 lg:flex">
            Nenhuma nota ainda.
            <Button onClick={() => create(null)}><Plus />Escrever a primeira</Button>
          </div>
        ) : (
          <section aria-label="Notas mais recentes" className="hidden min-w-0 flex-1 px-10 pt-4.5 pb-10 lg:block">
            <h2 className="flex min-h-10 items-center text-lg font-semibold">Mais recentes</h2>
            <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-4">{recent.map((n) => <NoteCard key={n.id} note={n} />)}</div>
          </section>
        )}
        {lesson && <Lesson module={lesson} />}
      </main>
    </Shell>
  )
}

/** Aba Notas: as notas deste módulo, em cartões que ocupam a largura toda. */
export function ModuleNotes({ module: m }: { module: Module }) {
  const notes = liveNotes(useNotes()).filter((n) => n.module_key === m.key)
  const create = useNewNote()
  return (
    <ModulePage module={m} tab="Notas">
      {notes.length ? (
        <div className="grid gap-3 md:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] md:gap-4">
          <button type="button" onClick={() => create(m.key)} className="flex min-h-14 items-center justify-center gap-2 rounded-lg border border-dashed border-strong font-medium text-ink2 transition-colors duration-150 hover:bg-panel hover:text-ink md:min-h-48"><Plus size={20} strokeWidth={1.75} />Nova nota</button>
          {notes.map((n) => <NoteCard key={n.id} note={n} />)}
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 py-16 text-center text-ink2">
          Nenhuma nota deste módulo ainda.
          <Button onClick={() => create(m.key)}><Plus />Escrever a primeira</Button>
        </div>
      )}
    </ModulePage>
  )
}
