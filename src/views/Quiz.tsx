import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import type { Module } from '@/lib/content'
import { finishQuiz, getQuiz, saveQuiz } from '@/lib/progress'
import { startQuiz, stillValid, toggle, type QuizSession } from '@/lib/quiz'
import { Button, plural, Steps } from '@/ui/bits'
import { Icon } from '@/ui/Icon'
import { Line, Rich } from '@/ui/Rich'
import { Visual } from '@/ui/Visual'

export function Quiz({ module: m }: { module: Module }) {
  const navigate = useNavigate()
  const [s, setS] = useState<QuizSession>(() => {
    const saved = getQuiz(m.key)
    return saved && stillValid(saved, m.questions) ? saved : startQuiz(m.questions, 'module')
  })
  const questions = s.ids.map((id) => m.questions.find((q) => q.id === id)!)
  const q = questions[s.at]
  const chosen = s.answers[q.id] ?? []
  const last = s.at === questions.length - 1
  const blank = questions.filter((x) => !s.answers[x.id]?.length).length

  const update = (patch: Partial<QuizSession>) => {
    const next = { ...s, ...patch }
    setS(next)
    saveQuiz(m.key, next)
  }
  const go = (at: number) => {
    update({ at })
    scrollTo(0, 0)
  }
  const pick = (option: number) => update({ answers: { ...s.answers, [q.id]: toggle(q, chosen, option) } })
  const next = () => {
    if (!last) return go(s.at + 1)
    finishQuiz(m.key, questions, s)
    navigate(`/${m.key}/resultado`, { replace: true })
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || document.querySelector('dialog[open]')) return
      const at = 'abcde'.indexOf(e.key.toLowerCase()) >= 0 ? 'abcde'.indexOf(e.key.toLowerCase()) : Number(e.key) - 1
      if (at >= 0 && at < q.options.length) pick(s.order[q.id][at])
      // Com o foco num botão ou link, o Enter é dele.
      else if (e.key === 'Enter' && !(e.target as HTMLElement).closest('a, button')) next()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  return (
    <div className="flex min-h-dvh flex-col">
      <title>{`Questão ${s.at + 1} · ${m.title}`}</title>
      <Steps exit={`/${m.key}`} label="Sair das questões" n={s.at + 1} of={questions.length} />
      <main key={q.id} className={`mx-auto grid w-full flex-1 content-start gap-4 px-5 pt-2 pb-5 md:content-center md:gap-x-10 md:gap-y-5 md:px-6 md:py-5 ${q.visual ? 'max-w-275 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]' : 'max-w-190'}`}>
        <div className={`flex flex-col gap-3 ${q.visual ? 'md:col-start-2' : ''}`}>
          {q.scenario && <Rich text={q.scenario} className="text-[15px] text-ink2" />}
          <h1 className={`text-[17px] leading-snug font-semibold text-pretty ${q.visual ? 'md:text-xl' : 'md:text-[22px]'}`}><Line text={q.question} /></h1>
          {q.answerIndices && !/marque todas/i.test(q.question) && <p className="text-ink2">Marque todas as certas.</p>}
        </div>
        {q.visual && <div className="min-w-0 md:col-start-1 md:row-span-2 md:row-start-1 md:self-center"><Visual v={q.visual} /></div>}
        <div className={`flex flex-col gap-4 ${q.visual ? 'md:col-start-2' : ''}`}>
          {q.assertions && (
            <div className="flex flex-col gap-2 text-[15px] text-ink2">
              <p><strong className="font-semibold text-ink">I.</strong> <Line text={q.assertions.first} /></p>
              <p><strong className="font-semibold text-ink">II.</strong> <Line text={q.assertions.second} /></p>
            </div>
          )}
          <div role="group" aria-label="Alternativas" className="flex flex-col gap-2 md:gap-2.5">
            {s.order[q.id].map((option, i) => {
              const on = chosen.includes(option)
              return (
                <button key={option} type="button" aria-pressed={on} onClick={() => pick(option)} className={`flex min-h-11 w-full gap-3 rounded-md border px-3.5 py-2.5 text-left leading-snug transition-colors duration-150 ${on ? 'border-acc bg-sel' : 'border-line bg-bg hover:border-strong'} ${q.visual ? 'text-[15px]' : 'md:px-4 md:py-3.5'}`}>
                  {q.answerIndices ? (
                    <span className={`mt-px flex size-5 flex-none items-center justify-center rounded-sm border ${on ? 'border-acc bg-acc text-acc-ink' : 'border-field'}`}>{on && <Icon name="check" size={14} />}</span>
                  ) : (
                    <span className={`flex-none font-semibold ${on ? 'text-acc' : 'text-mute'}`}>{'ABCDE'[i]}</span>
                  )}
                  <span><Line text={q.options[option]} /></span>
                </button>
              )
            })}
          </div>
        </div>
      </main>
      <footer className={`sticky bottom-0 mx-auto flex w-full items-center justify-between gap-3 bg-bg px-5 pt-3 pb-5 md:static md:px-6 md:pb-8 ${q.visual ? 'max-w-275' : 'max-w-190'}`}>
        <button type="button" onClick={() => go(s.at - 1)} className={`-ml-3 min-h-11 rounded-md px-3 text-ink2 hover:bg-panel ${s.at === 0 ? 'invisible' : ''}`}>Voltar</button>
        <div className="flex items-center gap-4">
          {last && blank > 0 && <span className="text-sm text-mute">{blank} sem resposta</span>}
          <Button main onClick={next}>{last ? 'Ver nota' : 'Próxima'}</Button>
        </div>
        <span role="status" className="sr-only">{`Questão ${s.at + 1} de ${plural(questions.length, 'questão', 'questões')}`}</span>
      </footer>
    </div>
  )
}
