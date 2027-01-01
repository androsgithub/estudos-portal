import type { Question } from './content'

export interface QuizSession {
  /** `mixed`: questões sorteadas de várias matérias, sem nota de módulo. */
  mode: 'module' | 'errors_only' | 'mixed'
  ids: string[]
  /** Ordem em que as alternativas aparecem, por questão. */
  order: Record<string, number[]>
  /** Alternativas marcadas, sempre pelo índice do arquivo. */
  answers: Record<string, number[]>
  at: number
  startedAt: number
}

export function shuffle<T>(list: T[], random = Math.random): T[] {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function startQuiz(questions: Question[], mode: QuizSession['mode']): QuizSession {
  return {
    mode,
    ids: questions.map((q) => q.id),
    order: Object.fromEntries(questions.map((q) => [q.id, q.keepOptionOrder ? q.options.map((_, i) => i) : shuffle(q.options.map((_, i) => i))])),
    answers: {},
    at: 0,
    startedAt: Date.now(),
  }
}

export const rightAnswers = (q: Question) => q.answerIndices ?? [q.answerIndex!]

export function isRight(q: Question, chosen: number[]) {
  const right = rightAnswers(q)
  return chosen.length === right.length && right.every((i) => chosen.includes(i))
}

/** Marca ou desmarca. Com uma certa só, a nova escolha troca a anterior. */
export function toggle(q: Question, chosen: number[], option: number) {
  if (chosen.includes(option)) return chosen.filter((i) => i !== option)
  return q.answerIndices ? [...chosen, option].sort((a, b) => a - b) : [option]
}

/** A sessão guardada ainda serve? As questões podem ter mudado desde então. */
export const stillValid = (s: QuizSession, questions: Question[]) =>
  s.ids.length > 0 &&
  s.ids.every((id) => {
    const q = questions.find((x) => x.id === id)
    return q && s.order[id]?.length === q.options.length
  })
