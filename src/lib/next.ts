import type { Module } from './content'
import { gradeText, type Progress } from './progress'
import { stillValid, type QuizSession } from './quiz'

export interface Next {
  module: Module
  detail: string
  /** Parou no meio das questões: o botão volta direto para elas. */
  resume: boolean
  to: string
}

const score = (m: Module, p: Progress) => p.modules[m.key]?.last_score_pct ?? null
/** O primeiro sem nota. O que ainda só tem a trilha fica para depois do que já tem questões. */
const fresh = <T extends { unit: Module }>(list: T[], p: Progress) => {
  const open = list.filter(({ unit }) => score(unit, p) === null)
  return open.find(({ unit }) => unit.questions.length) ?? open[0]
}

/** A semana da vez no módulo. Nenhuma, com todas feitas. */
export const currentWeek = (m: Module, p: Progress) => fresh(m.weeks.map((unit) => ({ unit })), p)?.unit

/** O destaque no início: onde você parou, a primeira semana (ou módulo) sem nota ou, com tudo feito, a de nota mais baixa. */
export function nextModule(mods: Module[], p: Progress, quizzes: Record<string, QuizSession | undefined>, part: (key: string) => number): Next {
  const stopped = mods
    .flatMap((module) =>
      [module, ...module.weeks].flatMap((unit) => {
        const quiz = quizzes[unit.key]
        return quiz && stillValid(quiz, unit.questions) ? [{ module, unit, quiz }] : []
      }),
    )
    .sort((a, b) => b.quiz.startedAt - a.quiz.startedAt)[0]
  if (stopped) return { module: stopped.module, detail: `Você parou na questão ${stopped.quiz.at + 1} de ${stopped.quiz.ids.length}`, resume: true, to: `/${stopped.unit.key}/questoes` }

  // No treino em voz alta, quem diz a semana da vez são as contagens, e não a nota.
  const units = mods.flatMap((module) => (module.weeks.length && !module.training ? module.weeks : [module]).map((unit) => ({ module, unit })))
  const next = fresh(units, p)
  if (next) {
    const { module, unit } = next
    const detail = unit !== module ? unit.title : (module.training?.parts[part(module.key)]?.title ?? (module.questions.length ? `${module.questions.length} questões e ${module.cards.length} cartões` : `Trilha de ${module.topics.length} etapas`))
    return { module, detail, resume: false, to: `/${unit.key}` }
  }

  const { module, unit } = units.reduce((low, x) => (score(x.unit, p)! < score(low.unit, p)! ? x : low))
  const grade = gradeText(score(unit, p)!)
  return { module, detail: unit === module ? `Sua nota mais baixa: ${grade}` : `Sua nota mais baixa: ${grade}, na ${unit.title.split(':')[0].toLowerCase()}`, resume: false, to: `/${unit.key}` }
}
