import { Check, ChevronLeft, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Module, Question, Subject } from '@/lib/content'
import { nextModule } from '@/lib/next'
import { getProgress, getQuizzes } from '@/lib/progress'
import { rightAnswers } from '@/lib/quiz'
import { findQuestions } from '@/lib/search'
import { currentPart } from '@/lib/training'
import { Fold, Why } from '@/ui/Answer'
import { plural, Title } from '@/ui/bits'
import { Line } from '@/ui/Rich'
import { Shell } from '@/ui/Shell'
import { Visual } from '@/ui/Visual'

function Options({ q }: { q: Question }) {
  const right = rightAnswers(q)
  return (
    <ul className="mt-1 flex flex-col gap-2.5">
      {q.options.map((o, i) => (
        <li key={i} className={`flex gap-2.5 ${right.includes(i) ? 'font-medium text-ok' : 'text-ink2'}`}>
          <span className="mt-0.5 w-4.5 flex-none">{right.includes(i) && <Check size={18} strokeWidth={2} role="img" aria-label="Certa:" />}</span>
          <span className="min-w-0"><Line text={o} /></span>
        </li>
      ))}
    </ul>
  )
}

const List = ({ module: m, questions }: { module: Module; questions: Question[] }) => (
  <ul>
    {questions.map((q) => (
      <Fold key={q.id} q={q} why={<Why q={q} module={m} visual={q.explanationVisual} />}>
        {q.visual && <div className="mt-1 max-w-130"><Visual v={q.visual} /></div>}
        <Options q={q} />
      </Fold>
    ))}
  </ul>
)

/** As questões da matéria com a resposta e a explicação, para consultar sem responder. O módulo e a busca ficam no endereço. */
export function Bank({ subject }: { subject: Subject }) {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') ?? '')
  const mods = subject.modules.filter((m) => m.questions.length)
  // Sem módulo no endereço, abre no da vez. Só na entrada: depois, quem troca é a pessoa.
  const [first] = useState(() => mods.length > 0 && nextModule(mods, getProgress(), getQuizzes(), currentPart).module)
  const m = mods.find((x) => x.key === `${subject.id}/${params.get('modulo')}`) ?? first

  useEffect(() => {
    const t = setTimeout(() => setParams((p) => {
      const next = new URLSearchParams(p)
      if (query.trim()) next.set('q', query)
      else next.delete('q')
      return next
    }, { replace: true }), 250)
    return () => clearTimeout(t)
  }, [query, setParams])

  if (!m) return <Navigate to={`/${subject.id}`} replace />
  const pick = (key: string) => {
    setParams((p) => {
      const next = new URLSearchParams(p)
      next.set('modulo', key.split('/')[1])
      return next
    }, { replace: true })
    scrollTo(0, 0)
  }
  const searching = query.trim() !== ''
  const found = searching ? findQuestions(m.questions, query) : []
  const loose = m.questions.filter((q) => !m.weeks.some((w) => w.questions.includes(q)))

  return (
    <Shell top={false}>
      <title>{`Banco de questões · ${subject.title}`}</title>
      <main className="mx-auto flex w-full max-w-350 flex-col px-5 pb-24 md:px-10 huge:[zoom:1.35]">
        <div className="sticky top-0 z-20 flex min-h-15 items-center bg-bg md:pt-2">
          <Link to={`/${subject.id}`} className="-ml-1.5 flex min-h-11 items-center gap-1.5 rounded-md pr-3 pl-1 text-ink2 hover:bg-panel"><ChevronLeft size={18} strokeWidth={1.75} />{subject.title}</Link>
        </div>
        <Title className="pt-1 text-[1.625rem] md:text-[2.125rem]">Banco de questões</Title>
        {/* No celular só o Voltar fica preso: os dois campos tomariam um quarto da tela. */}
        <div className="z-10 flex flex-col gap-3 bg-bg pt-3.5 pb-3 md:sticky md:top-17 md:flex-row md:pt-4">
          {mods.length > 1 && (
            <Select value={m.key} onValueChange={pick}>
              <SelectTrigger aria-label="Módulo" className="min-w-65 max-md:w-full"><SelectValue /></SelectTrigger>
              <SelectContent position="popper">{mods.map((x) => <SelectItem key={x.key} value={x.key}>{x.title}</SelectItem>)}</SelectContent>
            </Select>
          )}
          <label className="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-md border border-field px-3 text-mute focus-within:border-acc focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-acc max-md:flex-none md:pointer-fine:h-10">
            <Search size={18} strokeWidth={1.75} className="flex-none" />
            <input type="search" aria-label={`Buscar nas questões de ${m.title}`} placeholder="Buscar nas questões" value={query} onChange={(e) => { setQuery(e.target.value); if (matchMedia('(width >= 48rem)').matches) scrollTo(0, 0) }} className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-mute" />
          </label>
        </div>
        <p role="status" className={searching ? 'pt-2 pb-1 text-mute' : 'sr-only'}>{searching && (found.length ? plural(found.length, 'questão', 'questões') : `Nada com “${query.trim()}” em ${m.title}.`)}</p>
        <div className="@container flex flex-col gap-8 md:gap-11">
          {searching ? (
            <List module={m} questions={found} />
          ) : (
            <>
              {m.weeks.filter((w) => w.questions.length).map((w) => (
                <section key={w.key} className="pt-3">
                  <h2 className="mb-1.5 font-serif text-xl font-bold text-balance md:text-2xl">{w.title}</h2>
                  <List module={m} questions={w.questions} />
                </section>
              ))}
              {loose.length > 0 && <List module={m} questions={loose} />}
            </>
          )}
        </div>
      </main>
    </Shell>
  )
}
