import { ChevronLeft } from 'lucide-react'
import { Link, Navigate, useNavigate } from 'react-router'
import type { Module, Question } from '@/lib/content'
import { gradeText, saveQuiz, useProgress, type Answer } from '@/lib/progress'
import { rightAnswers, startQuiz } from '@/lib/quiz'
import { Button, ButtonLink } from '@/ui/bits'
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

function Wrong({ q, a, module }: { q: Question; a: Answer; module: Module }) {
  const visual = q.explanationVisual ?? q.visual
  return (
    <li className="flex flex-col gap-2.5 border-t border-line py-5">
      <h2 className="leading-snug font-semibold"><Line text={q.question} /></h2>
      {a.chosen && (a.chosen.length ? <Options label="Você marcou" q={q} list={a.chosen} className="text-bad" /> : <p className="text-bad">Você não respondeu.</p>)}
      <Options label={rightAnswers(q).length > 1 ? 'Certas' : 'Certa'} q={q} list={rightAnswers(q)} className="text-ok" />
      <Rich text={q.explanation} className="text-ink2" />
      {visual && <div className="mt-1.5 max-w-130"><Visual v={visual} /></div>}
      <Origin module={module} id={q.id} />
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
      <header className="flex min-h-15 items-center px-3 md:px-8">
        <Link to={`/${m.key}`} className="flex min-h-11 items-center gap-2 rounded-md pr-3 text-ink2 hover:bg-panel"><ChevronLeft size={18} strokeWidth={1.75} />{m.title}</Link>
      </header>
      <main className="mx-auto flex max-w-190 flex-col gap-6 px-5 pt-3 pb-12 md:gap-8 md:px-6 md:pt-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-serif text-[64px] leading-none font-bold md:text-[72px]"><span className="sr-only">Nota </span>{gradeText(attempt.score_pct)}</h1>
            <p className="mt-2 text-ink2">{attempt.correct_count} de {attempt.total_questions} {attempt.total_questions === 1 ? 'certa' : 'certas'}</p>
          </div>
          {wrong.length > 0 ? <Button main onClick={redo}>{wrong.length === 1 ? 'Refazer a errada' : `Refazer as ${wrong.length} erradas`}</Button> : <ButtonLink main to={`/${m.key}`}>Voltar ao módulo</ButtonLink>}
        </div>
        {wrong.length > 0 && <ul>{wrong.map((w) => <Wrong key={w.q.id} module={m} {...w} />)}</ul>}
      </main>
    </>
  )
}
