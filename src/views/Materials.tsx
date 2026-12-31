import { passage, subjectOf, type Lesson, type Module, type Ref } from '@/lib/content'
import { plural } from '@/ui/bits'
import { ChevronDown } from 'lucide-react'
import { ModulePage } from '@/ui/ModulePage'
import { LessonLink, Watch } from '@/ui/Source'
import { ShelfGroups } from './Shelf'

/** Quantas questões e cartões do módulo saíram de cada trecho ou aula. */
function counter(m: Module) {
  const cards = new Set(m.cards.map((c) => c.id))
  return (match: (r: Ref) => boolean) => {
    const ids = Object.entries(m.sources).filter(([, refs]) => refs.some(match)).map(([id]) => id)
    const c = ids.filter((id) => cards.has(id)).length
    const q = ids.length - c
    return [q && plural(q, 'questão', 'questões'), c && plural(c, 'cartão', 'cartões')].filter(Boolean).join(', ')
  }
}

const link = 'inline-flex min-h-11 items-center text-acc hover:underline md:pointer-fine:min-h-8'

export function Materials({ module: m }: { module: Module }) {
  const course = subjectOf(m).course!
  const count = counter(m)
  const used = [...new Set(Object.values(m.sources).flat())]
  // As aulas do módulo primeiro; depois as de outros módulos que alguma questão também usa.
  const own = (l: Lesson) => m.lessons.includes(l.n)
  const lessons = [...course.lessons.filter(own), ...course.lessons.filter((l) => !own(l) && used.some((r) => passage(m, r).lesson === l))]
  const outside = Object.values(m.sources).filter((refs) => !refs.length).length
  return (
    <ModulePage module={m} tab="Materiais">
      <div className="flex w-full max-w-190 flex-col gap-8 @min-[62rem]:grid @min-[62rem]:max-w-none @min-[62rem]:grid-cols-2 @min-[62rem]:items-start @min-[62rem]:gap-12 @min-[81rem]:gap-16 @min-[126rem]:grid-cols-3">
        <section className="@min-[126rem]:col-span-2">
          <div className="flex items-end justify-between gap-4 pb-3">
            <div>
              <h2 className="font-semibold">Aulas em vídeo</h2>
              <p className="text-sm text-mute">{course.origin}</p>
            </div>
            <a href={course.playlist} target="_blank" rel="noreferrer" className={link}>Abrir a playlist</a>
          </div>
          {/* Em ultrawide, as aulas ficam em duas colunas. */}
          <div className="@min-[126rem]:grid @min-[126rem]:grid-cols-2 @min-[126rem]:items-start @min-[126rem]:gap-x-16">
            {lessons.map((l) => {
              const refs = used.filter((r) => passage(m, r).lesson === l).sort((a, b) => Object.keys(l.passages).indexOf(passage(m, a).at) - Object.keys(l.passages).indexOf(passage(m, b).at))
              const uses = count((r) => refs.includes(r))
              const name = (
                <span className="min-w-0 flex-1">
                  <span className="block leading-snug font-semibold">Aula {l.n}. {l.title}</span>
                  <span className="mt-0.5 block text-sm text-mute">{l.length}{uses ? `, usada em ${uses}` : ''}</span>
                </span>
              )
              const row = 'flex min-h-16 items-center gap-3 border-t border-line py-2.5'
              if (!refs.length) return <Watch key={l.n} lesson={l} name={l.title} className={`${row} hover:text-acc`}>{name}</Watch>
              return (
                <details key={l.n} className="group">
                  <summary className={`${row} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
                    {name}
                    <span className="text-mute transition-transform duration-150 group-open:rotate-180"><ChevronDown size={18} strokeWidth={1.75} /></span>
                  </summary>
                  <ul className="pb-3">
                    {refs.map((r) => {
                      const p = passage(m, r)
                      return (
                        <li key={r}>
                          <Watch lesson={l} at={p.at} name={p.name} className="-mx-2 flex min-h-11 items-center gap-4 rounded-md px-2 py-1.5 leading-snug hover:bg-panel">
                            <span className="w-11 flex-none text-acc tabular-nums">{p.at}</span>
                            <span className="flex-1">{p.name}</span>
                            <span className="max-w-[40%] text-right text-sm text-mute">{count((x) => x === r)}</span>
                          </Watch>
                        </li>
                      )
                    })}
                  </ul>
                </details>
              )
            })}
          </div>
          {outside > 0 && <p className="border-t border-line pt-3 text-sm text-mute">{plural(outside, 'item não está', 'itens não estão')} nas aulas: {outside === 1 ? 'é complemento' : 'são complementos'}.</p>}
        </section>
        {m.readings.length > 0 && <section>
          <h2 className="font-semibold">Leitura indicada nas aulas</h2>
          <p className="pb-3 text-sm text-mute">As questões e os cartões saíram dos vídeos, não destes textos.</p>
          <ul>
            {m.readings.map((r) => (
              <li key={r.title} className="border-t border-line py-3.5">
                <h3 className="leading-snug font-semibold">{r.title}</h3>
                <p className="mt-0.5 text-sm text-mute">{r.by}</p>
                <ul className="mt-1">
                  {r.parts.map((p) => (
                    <li key={p.text} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-1">
                      <span>{p.text}</span>
                      <span className="flex items-center gap-2.5 text-sm text-mute">Indicada em <LessonLink module={m} from={p.from} /></span>
                    </li>
                  ))}
                </ul>
                {r.url && <a href={r.url} target="_blank" rel="noreferrer" className={link}>Abrir o texto</a>}
              </li>
            ))}
          </ul>
        </section>}
      </div>
      {/* Além das aulas: o que foi escolhido para cada semana. */}
      {m.shelf && <div className="mt-12 md:mt-16"><ShelfGroups module={m} shelf={m.shelf} /></div>}
    </ModulePage>
  )
}
