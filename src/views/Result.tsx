import { ChevronLeft } from 'lucide-react'
import { Link, Navigate, useNavigate } from 'react-router'
import { baseKey, mixed, moduleOf, type Module, type Question } from '@/lib/content'
import { gradeText, saveQuiz, useProgress, type Answer } from '@/lib/progress'
import { rightAnswers, startQuiz } from '@/lib/quiz'
import { Assertions } from '@/ui/Assertions'
import { Button, ButtonLink, Scene } from '@/ui/bits'
import { Line, Rich } from '@/ui/Rich'
import { Origin } from '@/ui/Source'
import { Visual } from '@/ui/Visual'

const Options = ({ label, q, list, className }: { label: string; q: Question; list: number[]; className: string }) =>
  list.length > 1 ? (
    <div className={className}>
      <p>{label}:</p>
      <ul className="mt-1 flex list-disc flex-col gap-1 pl-5">{list.map((i) => <li key={i}><Line text={q.options[i]} /></li>)}</ul>
    </div>
  ) : (
    <p className={className}>{label}: <Line text={q.options[list[0]]} /></p>
  )

/** Em tela larga: de um lado a pergunta e as respostas, do outro a explicação. */
function Wrong({ q, a, module }: { q: Question; a: Answer; module: Module }) {
  const visual = q.explanationVisual ?? q.visual
  return (
    <li className="flex flex-col gap-2.5 border-line py-5 not-first:border-t md:py-7 xl:grid xl:grid-cols-2 xl:gap-16 xl:py-9">
      <div className="flex flex-col gap-2.5 xl:gap-3.5">
        {q.scenario && <Rich text={q.scenario} className="text-ink2" />}
        <h2 className="leading-snug font-semibold md:text-lg xl:text-xl"><Line text={q.question} /></h2>
        <Assertions q={q} className="text-ink2" />
        {a.chosen && (a.chosen.length ? <Options label="Você marcou" q={q} list={a.chosen} className="text-bad" /> : <p className="text-bad">Você não respondeu.</p>)}
        <Options label={rightAnswers(q).length > 1 ? 'Certas' : 'Certa'} q={q} list={rightAnswers(q)} className="text-ok" />
      </div>
      <div className="flex min-w-0 flex-col gap-2.5 xl:gap-3.5">
        <Rich text={q.explanation} className="text-ink2" />
        {visual && <div className="mt-1.5 max-w-130 xl:max-w-none"><Visual v={visual} /></div>}
        <Origin module={module} id={q.id} />
      </div>
    </li>
  )
}

export function Result({ module: m }: { module: Module }) {
  const navigate = useNavigate()
  const attempt = useProgress().attempts.find((a) => a.quiz_key === m.key)
  if (!attempt) return <Navigate to={`/${m.key}`} replace />
  const wrong = attempt.answers_json.filter((a) => !a.is_correct).flatMap((a) => {
    const q = m.questions.find((x) => x.id === a.question_id)
    return q ? [{ q, a }] : []
  })
  const redo = () => {
    saveQuiz(m.key, startQuiz(wrong.map((w) => w.q), 'errors_only'))
    navigate(`/${m.key}/questoes`)
  }
  return (
    <>
      <title>{`Nota ${gradeText(attempt.score_pct)} · ${m.title}`}</title>
      <main>
        {/* Fora da faixa, para continuar no alto até o fim da página. */}
        <div className="tint sticky top-0 z-20 flex min-h-15 items-center px-3 md:px-8" style={{ backgroundColor: m.color }}>
          <Link to={`/${m.key}`} className="flex min-h-11 items-center gap-2 rounded-md pr-3 hover:bg-panel"><ChevronLeft size={18} strokeWidth={1.75} />{m.title}</Link>
        </div>
        <div className="tint" style={{ backgroundColor: m.color }}>
          <div className="mx-auto flex max-w-225 items-center xl:max-w-350 huge:[zoom:1.35] justify-between gap-4 px-5 pt-1 pb-6 md:px-6 md:pb-9">
            <div className="flex flex-col items-start">
              <h1 className="font-serif text-[4.5rem] leading-none font-bold md:text-[6.5rem]"><span className="sr-only">Nota </span>{gradeText(attempt.score_pct)}</h1>
              <p className="mt-2 mb-4 md:mb-5 md:text-lg">{attempt.correct_count} de {attempt.total_questions} {attempt.total_questions === 1 ? 'certa' : 'certas'}</p>
              <div className="flex flex-wrap gap-2.5">
                {wrong.length > 0 ? <Button main onClick={redo}>{wrong.length === 1 ? 'Refazer a errada' : `Refazer as ${wrong.length} erradas`}</Button> : <ButtonLink main to={`/${m.key}`}>{m === mixed ? 'Voltar a Praticar' : m.key === baseKey(m.key) ? 'Voltar ao módulo' : 'Voltar à semana'}</ButtonLink>}
                <ButtonLink to="/" className="border-ink/40 bg-transparent">Ir para Hoje</ButtonLink>
              </div>
            </div>
            {m !== mixed && <Scene module={m} className="w-36 md:w-58" />}
          </div>
        </div>
        <div className="mx-auto max-w-225 px-5 pt-2 xl:max-w-350 huge:[zoom:1.35] pb-12 md:px-6 md:pt-3">
          {wrong.length > 0 && <ul>{wrong.map((w) => <Wrong key={w.q.id} module={moduleOf(w.q.id) ?? m} {...w} />)}</ul>}
        </div>
      </main>
    </>
  )
}
