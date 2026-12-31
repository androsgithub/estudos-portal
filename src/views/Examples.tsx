import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Suspense } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { inOrder, type Module } from '@/lib/content'
import { ButtonLink } from '@/ui/bits'
import { ExampleCode } from '@/ui/Code'
import { ExampleArt } from '@/ui/ExampleArt'
import { ModulePage, TopicIcon } from '@/ui/ModulePage'
import { Line } from '@/ui/Rich'
import { LessonLink } from '@/ui/Source'

/** Um exemplo por página. No endereço, "6-2" é o segundo exemplo do assunto 6. */
export function Examples({ module: m }: { module: Module }) {
  const navigate = useNavigate()
  const { example: at } = useParams()
  const old = useSearchParams()[0].get('assunto')
  const list = inOrder(m)
  const all = list.flatMap(({ topic: t, i }) => t.examples.map((e, j) => ({ ...e, topic: i, n: j, path: `/${m.key}/exemplos/${i + 1}-${j + 1}` })))
  const wanted = all.findIndex((e) => `${e.topic + 1}-${e.n + 1}` === (at ?? `${old}-1`))
  const i = Math.max(0, wanted)
  const e = all[i]
  const topic = m.topics[e.topic]
  const [before, after] = [all[i - 1], all[i + 1]]
  // O último exemplo da semana leva às questões dela.
  const week = m.weeks[(topic.week ?? 0) - 1]
  const quiz = week?.questions.length ? (after && m.topics[after.topic].week === topic.week ? '' : week.key) : after ? '' : m.key
  const first = (t: number) => `/${m.key}/exemplos/${t + 1}-1`

  return (
    <ModulePage module={m} tab="Exemplos">
      {/* A folga à direita deixa "Próximo" longe do botão flutuante. */}
      <div className="flex flex-1 gap-9 md:pr-10 @min-[1800px]:gap-14">
        <nav aria-label="Exemplos por assunto" className="sticky top-18 -ml-2.5 hidden w-68 flex-none flex-col gap-0.5 self-start overflow-y-auto text-[0.9375rem] @2xl:flex max-h-[calc(100dvh-6rem)]">
          {list.map(({ topic: t, i: k }) => t.examples.length > 0 && (
            <div key={t.title}>
              <Link to={first(k)} aria-expanded={k === e.topic} className={`flex min-h-11 items-center gap-2.5 rounded-md pointer-fine:min-h-10 px-2.5 py-1 leading-tight hover:bg-panel ${k === e.topic ? 'font-semibold' : 'text-mute'}`}><TopicIcon name={t.icon} className="" />{t.title}</Link>
              {k === e.topic && (
                <div className="mt-0.5 mb-1.5 ml-4.75 flex flex-col gap-0.5 border-l border-line pl-3">
                  {t.examples.map((x, j) => (
                    <Link key={x.title} to={`/${m.key}/exemplos/${k + 1}-${j + 1}`} aria-current={j === e.n ? 'page' : undefined} className={`flex min-h-11 items-center rounded-md pointer-fine:min-h-9 px-2.5 py-1 leading-tight ${j === e.n ? 'bg-sel font-semibold text-acc' : 'text-ink2 hover:bg-panel'}`}>{x.title}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <article className="flex min-w-0 flex-1 flex-col gap-3.5 @2xl:gap-4.5">
          <Select value={String(e.topic)} onValueChange={(v) => navigate(first(Number(v)))}>
            <SelectTrigger aria-label="Assunto" className="w-full @2xl:hidden"><SelectValue /></SelectTrigger>
            <SelectContent position="popper">
              {list.map(({ topic: t, i: k }) => t.examples.length > 0 && <SelectItem key={t.title} value={String(k)}><TopicIcon name={t.icon} />{t.title}</SelectItem>)}
            </SelectContent>
          </Select>
          <div>
            <h2 className="text-[1.25rem] leading-tight font-semibold md:text-2xl">{e.title}</h2>
            <p className="mt-1 text-ink2 md:mt-1.5 md:text-[1.0625rem]"><Line text={e.text} /></p>
            {e.from && <div className="mt-3"><LessonLink module={m} from={e.from} name={e.title} /></div>}
          </div>
          <div className="@container">
            {/* Com espaço, o desenho e o código ficam lado a lado. */}
            <div className={`grid gap-3.5 @2xl:gap-4.5 ${e.code ? '@4xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] @4xl:items-start' : ''}`}>
              <Suspense fallback={<div className="aspect-3/2 rounded-lg border border-line" />}>
                <ExampleArt module={m.key} title={e.title} small={!!e.code} />
              </Suspense>
              {e.code && <ExampleCode key={e.path} code={e.code} />}
            </div>
          </div>
          <div className="mt-auto flex items-center justify-between gap-4 pt-1 @2xl:mt-0">
            {before ? <ButtonLink to={before.path} aria-label="Exemplo anterior" className="px-3 md:pr-4.5"><ChevronLeft strokeWidth={1.75} /><span className="hidden md:inline">Anterior</span></ButtonLink> : <span className="w-12 md:w-28" />}
            <span className="text-[0.9375rem] text-mute tabular-nums">{e.n + 1} de {topic.examples.length}</span>
            {quiz ? <ButtonLink main to={`/${quiz}/questoes`}>Ir às questões</ButtonLink> : <ButtonLink main to={after.path} className="pr-3 pl-4.5">Próximo<ChevronRight strokeWidth={1.75} /></ButtonLink>}
          </div>
        </article>
      </div>
    </ModulePage>
  )
}
