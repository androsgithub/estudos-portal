import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Suspense } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Module } from '@/lib/content'
import { ButtonLink } from '@/ui/bits'
import { ExampleArt } from '@/ui/ExampleArt'
import { ModulePage, TopicIcon } from '@/ui/ModulePage'
import { NotePanel } from '@/ui/NotePanel'
import { LessonLink } from '@/ui/Source'

/** Um exemplo por página. No endereço, "6-2" é o segundo exemplo do assunto 6. */
export function Examples({ module: m }: { module: Module }) {
  const navigate = useNavigate()
  const { example: at } = useParams()
  const old = useSearchParams()[0].get('assunto')
  const all = m.topics.flatMap((t, i) => t.examples.map((e, j) => ({ ...e, topic: i, n: j, path: `/${m.key}/exemplos/${i + 1}-${j + 1}` })))
  const wanted = all.findIndex((e) => `${e.topic + 1}-${e.n + 1}` === (at ?? `${old}-1`))
  const i = Math.max(0, wanted)
  const e = all[i]
  const topic = m.topics[e.topic]
  const [before, after] = [all[i - 1], all[i + 1]]
  const first = (t: number) => `/${m.key}/exemplos/${t + 1}-1`

  return (
    <ModulePage module={m} tab="Exemplos">
      <div className="flex flex-1 gap-9 @min-[1800px]:gap-14">
        <nav aria-label="Exemplos por assunto" className="sticky top-6 -ml-2.5 hidden w-68 flex-none flex-col gap-0.5 self-start text-[15px] @2xl:flex">
          {m.topics.map((t, k) => (
            <div key={t.title}>
              <Link to={first(k)} aria-expanded={k === e.topic} className={`flex min-h-10 items-center gap-2.5 rounded-md px-2.5 py-1 leading-tight hover:bg-panel ${k === e.topic ? 'font-semibold' : 'text-mute'}`}><TopicIcon name={t.icon} className="" />{t.title}</Link>
              {k === e.topic && (
                <div className="mt-0.5 mb-1.5 ml-4.75 flex flex-col gap-0.5 border-l border-line pl-3">
                  {t.examples.map((x, j) => (
                    <Link key={x.title} to={`/${m.key}/exemplos/${k + 1}-${j + 1}`} aria-current={j === e.n ? 'page' : undefined} className={`flex min-h-9 items-center rounded-md px-2.5 py-1 leading-tight ${j === e.n ? 'bg-sel font-semibold text-acc' : 'text-ink2 hover:bg-panel'}`}>{x.title}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <article className="flex min-w-0 max-w-215 flex-1 flex-col gap-3.5 @2xl:gap-4.5 @min-[112rem]:max-w-300 @min-[170rem]:max-w-400">
          <Select value={String(e.topic)} onValueChange={(v) => navigate(first(Number(v)))}>
            <SelectTrigger aria-label="Assunto" className="w-full @2xl:hidden"><SelectValue /></SelectTrigger>
            <SelectContent position="popper">
              {m.topics.map((t, k) => <SelectItem key={t.title} value={String(k)}><TopicIcon name={t.icon} />{t.title}</SelectItem>)}
            </SelectContent>
          </Select>
          <div>
            <h2 className="text-[20px] leading-tight font-semibold md:text-2xl">{e.title}</h2>
            <p className="mt-1 text-ink2 md:mt-1.5 md:text-[17px]">{e.text}</p>
            {e.from && <div className="text-sm md:mt-0.5"><LessonLink module={m} from={e.from} /></div>}
          </div>
          <Suspense fallback={<div className="aspect-3/2 rounded-lg border border-line" />}>
            <ExampleArt module={m.key} title={e.title} />
          </Suspense>
          <div className="mt-auto flex items-center justify-between gap-4 pt-1 @2xl:mt-0">
            {before ? <ButtonLink to={before.path} aria-label="Exemplo anterior" className="px-3 md:pr-4.5"><ChevronLeft strokeWidth={1.75} /><span className="hidden md:inline">Anterior</span></ButtonLink> : <span className="w-12 md:w-28" />}
            <span className="text-[15px] text-mute tabular-nums">{e.n + 1} de {topic.examples.length}</span>
            {after ? <ButtonLink main to={after.path} className="pr-3 pl-4.5">Próximo<ChevronRight strokeWidth={1.75} /></ButtonLink> : <ButtonLink main to={`/${m.key}/questoes`}>Ir às questões</ButtonLink>}
          </div>
        </article>

        <NotePanel module={m.key} className="ml-auto hidden @min-[1560px]:flex @min-[1560px]:w-100 @min-[2000px]:w-130" />
      </div>
    </ModulePage>
  )
}
