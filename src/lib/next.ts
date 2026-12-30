import type { Module } from './content'
import { gradeText, type Progress } from './progress'
import { stillValid, type QuizSession } from './quiz'

export interface Next {
  module: Module
  detail: string
  /** Parou no meio das questões: o botão volta direto para elas. */
  resume: boolean
}

/** O módulo em destaque no início: onde você parou, o primeiro sem nota ou, com todos feitos, o de nota mais baixa. */
export function nextModule(mods: Module[], p: Progress, quizzes: Record<string, QuizSession | undefined>, part: (key: string) => number): Next {
  const stopped = mods
    .flatMap((module) => {
      const quiz = quizzes[module.key]
      return quiz && stillValid(quiz, module.questions) ? [{ module, quiz }] : []
    })
    .sort((a, b) => b.quiz.startedAt - a.quiz.startedAt)[0]
  if (stopped) return { module: stopped.module, detail: `Você parou na questão ${stopped.quiz.at + 1} de ${stopped.quiz.ids.length}`, resume: true }

  const score = (m: Module) => p.modules[m.key]?.last_score_pct ?? null
  const fresh = mods.find((m) => score(m) === null)
  if (fresh) return { module: fresh, detail: fresh.training?.parts[part(fresh.key)]?.title ?? (fresh.questions.length ? `${fresh.questions.length} questões e ${fresh.cards.length} cartões` : `Trilha de ${fresh.topics.length} etapas`), resume: false }

  const module = mods.reduce((low, m) => (score(m)! < score(low)! ? m : low))
  return { module, detail: `Sua nota mais baixa: ${gradeText(score(module)!)}`, resume: false }
}
