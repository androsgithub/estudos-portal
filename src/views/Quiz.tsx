import { Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { mixed, moduleOf, subjectOf, type Module } from '@/lib/content'
import { finishQuiz, getQuiz, saveQuiz } from '@/lib/progress'
import { startQuiz, stillValid, toggle, type QuizSession } from '@/lib/quiz'
import { Assertions } from '@/ui/Assertions'
import { Button, plural, Steps } from '@/ui/bits'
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
  // No sorteio, a cor e o nome da matéria são os da questão.
  const own = m === mixed ? moduleOf(q.id)! : m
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
      else if (e.key === 'Enter') {
        const target = e.target as HTMLElement
        // Numa alternativa, o Enter avança: quem marca é o clique, a letra ou o espaço. Nos outros botões e links, ele é do botão.
        if (target.closest('[role=group]')) e.preventDefault()
        else if (target.closest('a, button')) return
        // Com questão em branco, só o botão entrega.
        if (!last || !blank) next()
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  const width = q.visual ? 'max-w-310 big:max-w-400 huge:[zoom:1.35]' : 'max-w-225 big:max-w-320 huge:[zoom:1.35]'
  return (
    <div className="flex min-h-dvh flex-col">
      <title>{`Questão ${s.at + 1} · ${m.title}`}</title>
      <main className="flex flex-1 flex-col md:flex-none">
        <Steps color={own.color} exit={`/${m.key}`} label="Sair das questões" n={s.at + 1} of={questions.length} />
        <div className="tint" style={{ backgroundColor: own.color }}>
          <div key={q.id} className={`mx-auto flex flex-col gap-3 px-5 pt-1 pb-6 md:px-6 md:pt-5 md:pb-11 big:gap-4 big:pt-9 big:pb-15 ${width}`}>
            {own !== m && <p className="text-mute big:text-xl">{subjectOf(own).title}</p>}
            {q.scenario && <Rich text={q.scenario} className="text-[0.9375rem] text-ink2 md:text-[1.0625rem] big:text-xl" />}
            <h1 className={`font-serif text-[1.25rem] leading-[1.35] font-bold text-pretty ${q.scenario || q.assertions || q.visual ? 'md:text-[1.625rem] big:text-[2.125rem]' : 'md:text-[1.875rem] big:text-[2.625rem]'}`}><Line text={q.question} /></h1>
            <Assertions q={q} className="text-[0.9375rem] md:text-[1.0625rem] big:gap-3 big:text-xl" />
            {q.answerIndices && !/marque todas/i.test(q.question) && <p className="text-ink2">Marque todas as certas.</p>}
          </div>
        </div>
        <div key={q.id} className={`mx-auto grid w-full flex-1 content-start md:flex-none items-start gap-5 px-5 pt-4.5 pb-3 md:gap-10 md:px-6 md:pt-8 big:gap-14 big:pt-12 ${width} ${q.visual ? 'md:grid-cols-2' : ''}`}>
          {q.visual && <div className="min-w-0"><Visual v={q.visual} /></div>}
          <div role="group" aria-label="Alternativas" className="flex flex-col gap-2 md:gap-2.5 big:gap-4">
            {s.order[q.id].map((option, i) => {
              const on = chosen.includes(option)
              return (
                <button key={option} type="button" aria-pressed={on} onClick={() => pick(option)} className={`flex min-h-11 w-full items-start gap-3 rounded-[10px] border p-3 text-left text-[0.9375rem] leading-snug transition-colors duration-150 md:items-center md:gap-4 big:min-h-24 big:gap-5 big:px-6 ${on ? 'border-acc bg-sel' : 'border-strong hover:bg-panel'} ${q.visual ? 'big:text-lg' : 'md:min-h-18 md:p-4 md:text-[1.0625rem] big:text-xl'}`}>
                  {q.answerIndices ? (
                    <span className={`flex size-7 flex-none items-center justify-center rounded-sm border ${on ? 'border-acc bg-acc text-acc-ink' : 'border-field'}`}>{on && <Check size={18} strokeWidth={2.5} />}</span>
                  ) : (
                    <span className={`flex size-7 flex-none items-center justify-center rounded-sm text-sm font-semibold ${on ? 'bg-acc text-acc-ink' : 'bg-line text-ink2'}`}>{'ABCDE'[i]}</span>
                  )}
                  <span className="py-0.75"><Line text={q.options[option]} /></span>
                </button>
              )
            })}
          </div>
        </div>
      </main>
      <footer className={`sticky bottom-0 mx-auto flex w-full items-center justify-between gap-3 bg-bg px-5 pt-3 pb-5 md:static md:px-6 md:pt-5 md:pb-8 ${width}`}>
        <button type="button" onClick={() => go(s.at - 1)} className={`-ml-3 min-h-11 rounded-md px-3 text-ink2 hover:bg-panel ${s.at === 0 ? 'invisible' : ''}`}>Voltar</button>
        <div className="flex items-center gap-4">
          {last && blank > 0 && <button type="button" onClick={() => go(questions.findIndex((x) => !s.answers[x.id]?.length))} className="min-h-11 rounded-md px-2 text-sm text-ink2 underline underline-offset-4 hover:bg-panel">{blank} sem resposta</button>}
          <Button main onClick={next}>{last ? 'Ver nota' : 'Próxima'}</Button>
        </div>
        <span role="status" className="sr-only">{`Questão ${s.at + 1} de ${plural(questions.length, 'questão', 'questões')}`}</span>
      </footer>
    </div>
  )
}
